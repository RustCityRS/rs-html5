import { Bz2State } from './Bz2State';

// 822 obf: i.bet.c
let method_7528: (arg0: {
    // 822 obf: i._gvy
    field_9835: number;
    // 822 obf: i._gwn
    field_9844: Uint32Array;
    // 822 obf: i._gwa
    field_9836: number;
    // 822 obf: i._gvv
    field_9832: boolean;
    // 822 obf: i._gwb
    field_9837: number;
    // 822 obf: i._gwq
    field_9847: boolean[];
    // 822 obf: i._gwp
    field_9846: boolean[];
    // 822 obf: i._gwo
    field_9845: number;
    // 822 obf: i._gwv
    field_9852: number[];
    // 822 obf: i._gwu
    field_9851: number[];
    // 822 obf: i._eod
    field_9853: number[][];
    // 822 obf: i._gww
    field_9854: number[][];
    // 822 obf: i._cjb
    base: number[][];
    // 822 obf: i._gwx
    field_9855: number[][];
    // 822 obf: i._gwz
    field_9856: number[];
    // 822 obf: i._gwg
    field_9840: number[];
    // 822 obf: i._gws
    field_9849: number[];
    // 822 obf: i._gwt
    field_9850: number[];
    // 822 obf: i._gwr
    field_9848: number[];
    // 822 obf: i._gvu
    field_9831: number;
    // 822 obf: i._gvs
    field_9830: number;
    // 822 obf: i._gwj
    field_9842: number[];
    // 822 obf: i._gwd
    field_9838: number;
    // 822 obf: i._gwh
    field_9841: number;
    // 822 obf: i._gwf
    field_9839: number;
    // 822 obf: i._gxa
    field_9857: number;
    // 822 obf: i._gvk
    field_9825: Uint8Array | null;
    // 822 obf: i._gvm
    field_9826: number;
    // 822 obf: i._gvo
    field_9827: number;
    // 822 obf: i._gvq
    field_9828: number;
    // 822 obf: i._gvr
    field_9829: number;
    // 822 obf: i._gvx
    field_9834: number;
    // 822 obf: i._gvw
    field_9833: number;
    // 822 obf: i._gve
    field_9820: Uint8Array | null;
    // 822 obf: i._gvf
    field_9821: number;
    // 822 obf: i._gvg
    field_9822: number;
    // 822 obf: i._gvh
    field_9823: number;
    // 822 obf: i._gvi
    field_9824: number;
}) => void;

// 822 obf: i.bet.z
const field_9977 = 1;
// 822 obf: i.bet.k
const field_9978 = 2;
// 822 obf: i.bet.q
const field_9979 = 10;
// 822 obf: i.bet.s
const field_9980 = 14;
// 822 obf: i.bet.D
const field_9981 = 0;
// 822 obf: i.bet.t
const field_9982 = 4;
// 822 obf: i.bet.i
const field_9983 = 4096;
// 822 obf: i.bet.b
const field_9984 = 16;
// 822 obf: i.bet.A
const field_9985 = 258;
// 822 obf: i.bet.o
const field_9986 = 23;
// 822 obf: i.bet.h
const field_9987 = 0;
// 822 obf: i.bet.e
const field_9988 = 1;
// 822 obf: i.bet.y
const field_9989 = 6;
// 822 obf: i.bet.r
const field_9990 = 50;
// 822 obf: i.bet.d
const field_9991 = 4;
// 822 obf: i.bet.B
const field_9992 = 2 + 9e5 / field_9990;
// 822 obf: i.bet.a
const field_9993 = new Bz2State();
// 822 obf: i.bet.u
// 822 obf: i.bet
export class Bz2Decoder {
    private constructor() {}

    // 822 obf: i.bet.n
    // 822 obf: i.bet._ecm
    static decompress(arg0: ArrayBuffer, arg1: number, arg2: ArrayBuffer, arg3: number, arg4: number): number {
        (field_9993.field_9820 as Uint8Array<ArrayBuffer> | null) = new Uint8Array(arg2);
        field_9993.field_9821 = arg4;
        (field_9993.field_9825 as Uint8Array<ArrayBuffer> | null) = new Uint8Array(arg0);
        field_9993.field_9826 = 0;
        (field_9993.field_9822 as number | null) = arg3;
        (field_9993.field_9827 as number | null) = arg1;
        (field_9993.field_9834 as number | null) = 0;
        (field_9993.field_9833 as number | null) = 0;
        (field_9993.field_9823 as number | null) = 0;
        (field_9993.field_9824 as number | null) = 0;
        (field_9993.field_9828 as number | null) = 0;
        (field_9993.field_9829 as number | null) = 0;
        (field_9993.field_9836 as number | null) = 0;
        (method_7528 as ((arg0: typeof field_9993) => void) & typeof method_7528)(field_9993);
        arg1 -= field_9993.field_9827!;
        field_9993.field_9820 = null;
        field_9993.field_9825 = null;
        return arg1;
    }
}

// 822 obf: i.bet.c
method_7528 = (arg0) => {
    let var3 = 0;
    let var4 = 0;
    let var5 = 0;
    let var6 = 0;
    let var7 = 0;
    let var8 = 0;
    let var9 = 0;
    let var10 = 0;
    let var11 = 0;
    let var12 = 0;
    let var13 = 0;
    let var14 = 0;
    let var15 = 0;
    let var16 = 0;
    let var17 = 0;
    let var18 = 0;
    let var19 = 0;
    let var20 = 0;
    let var21 = 0;
    let var22: number[] | null = null;
    let var23: number[] | null = null;
    let var24: number[] | null = null;
    arg0.field_9835 = 1;
    if (arg0.field_9844 === null) {
        arg0.field_9844 = new Uint32Array(new ArrayBuffer(arg0.field_9835 * 1e5 * 4));
    }
    let var25 = true;
    while (var25) {
        let var26 = method_7531(arg0);
        if (var26 == 23) {
            return;
        }
        var26 = method_7531(arg0);
        var26 = method_7531(arg0);
        var26 = method_7531(arg0);
        var26 = method_7531(arg0);
        var26 = method_7531(arg0);
        arg0.field_9836++;
        var26 = method_7531(arg0);
        var26 = method_7531(arg0);
        var26 = method_7531(arg0);
        var26 = method_7531(arg0);
        var26 = method_7532(arg0);
        if (var26 != 0) {
            arg0.field_9832 = true;
        } else {
            arg0.field_9832 = false;
        }
        arg0.field_9837 = 0;
        var26 = method_7531(arg0);
        arg0.field_9837 = (arg0.field_9837 << 8) | (var26 & 255);
        var26 = method_7531(arg0);
        arg0.field_9837 = (arg0.field_9837 << 8) | (var26 & 255);
        var26 = method_7531(arg0);
        arg0.field_9837 = (arg0.field_9837 << 8) | (var26 & 255);
        for (var3 = 0; var3 < 16; var3++) {
            var26 = method_7532(arg0);
            if (var26 == 1) {
                arg0.field_9847[var3] = true;
            } else {
                arg0.field_9847[var3] = false;
            }
        }
        for (var3 = 0; var3 < 256; var3++) {
            arg0.field_9846[var3] = false;
        }
        for (var3 = 0; var3 < 16; var3++) {
            if (arg0.field_9847[var3]) {
                for (var4 = 0; var4 < 16; var4++) {
                    var26 = method_7532(arg0);
                    if (var26 == 1) {
                        arg0.field_9846[var3 * 16 + var4] = true;
                    }
                }
            }
        }
        method_7534(arg0);
        var6 = arg0.field_9845 + 2;
        var7 = method_7533(3, arg0);
        var8 = method_7533(15, arg0);
        for (var3 = 0; var3 < var8; var3++) {
            var4 = 0;
            while (true) {
                var26 = method_7532(arg0);
                if (var26 == 0) {
                    break;
                }
                var4++;
            }
            arg0.field_9852[var3] = var4 & 255;
        }
        const var27 = new Uint8Array(new ArrayBuffer(field_9989));

        for (let var28 = 0; var28 < var7; var28++) {
            var27[var28] = var28;
        }
        for (var3 = 0; var3 < var8; var3++) {
            let var29 = arg0.field_9852[var3];
            const var30 = var27[var29];
            while (var29 > 0) {
                var27[var29] = var27[var29 - 1];
                var29--;
            }
            var27[0] = var30;
            arg0.field_9851[var3] = var30;
        }
        for (var5 = 0; var5 < var7; var5++) {
            var16 = method_7533(5, arg0);
            for (var3 = 0; var3 < var6; var3++) {
                while (true) {
                    var26 = method_7532(arg0);
                    if (var26 == 0) {
                        break;
                    }
                    var26 = method_7532(arg0);
                    if (var26 == 0) {
                        var16++;
                    } else {
                        var16--;
                    }
                }
                arg0.field_9853[var5][var3] = var16;
            }
        }
        for (var5 = 0; var5 < var7; var5++) {
            let var1 = 32;
            let var2 = 0;
            for (var3 = 0; var3 < var6; var3++) {
                if (arg0.field_9853[var5][var3] > var2) {
                    var2 = arg0.field_9853[var5][var3];
                }
                if (arg0.field_9853[var5][var3] < var1) {
                    var1 = arg0.field_9853[var5][var3];
                }
            }
            method_7535(arg0.field_9854[var5], arg0.base[var5], arg0.field_9855[var5], arg0.field_9853[var5], var1, var2, var6);
            arg0.field_9856[var5] = var1;
        }
        var9 = arg0.field_9845 + 1;
        var10 = -1;
        var11 = 0;
        for (var3 = 0; var3 <= 255; var3++) {
            arg0.field_9840[var3] = 0;
        }
        let var31 = field_9983 - 1;
        for (let var32 = 256 / field_9984 - 1; var32 >= 0; var32--) {
            for (let var33 = field_9984 - 1; var33 >= 0; var33--) {
                arg0.field_9849[var31] = (var32 * field_9984 + var33) & 255;
                var31--;
            }
            arg0.field_9850[var32] = var31 + 1;
        }
        var13 = 0;
        if (var11 == 0) {
            var10++;
            var11 = field_9990;
            var20 = arg0.field_9851[var10];
            var21 = arg0.field_9856[var20];
            var22 = arg0.field_9854[var20];
            var24 = arg0.field_9855[var20];
            var23 = arg0.base[var20];
        }
        var11--;
        var17 = var21;
        var18 = method_7533(var17, arg0);
        while (true) {
            if (var18 <= var22![var17]) {
                break;
            }
            var17++;
            var19 = method_7532(arg0);
            var18 = (var18 << 1) | var19;
        }
        var12 = var24![var18 - var23![var17]];
        while (true) {
            if (var12 == var9) {
                break;
            }
            if (var12 == field_9987 || var12 == field_9988) {
                var14 = -1;
                var15 = 1;
                do {
                    if (var12 == field_9987) {
                        var14 = var14 + 1 * var15;
                    } else if (var12 == field_9988) {
                        var14 = var14 + 2 * var15;
                    }

                    var15 = var15 * 2;
                    if (var11 == 0) {
                        var10++;
                        var11 = field_9990;
                        var20 = arg0.field_9851[var10];
                        var21 = arg0.field_9856[var20];
                        var22 = arg0.field_9854[var20];
                        var24 = arg0.field_9855[var20];
                        var23 = arg0.base[var20];
                    }
                    var11--;
                    var17 = var21;
                    var18 = method_7533(var17, arg0);
                    while (true) {
                        if (var18 <= var22![var17]) {
                            break;
                        }
                        var17++;
                        var19 = method_7532(arg0);
                        var18 = (var18 << 1) | var19;
                    }
                    var12 = var24![var18 - var23![var17]];
                } while (var12 == field_9987 || var12 == field_9988);
                var14++;
                var26 = arg0.field_9848[arg0.field_9849[arg0.field_9850[0]] & 255];
                arg0.field_9840[var26 & 255] += var14;
                while (var14 > 0) {
                    arg0.field_9844[var13] = var26 & 255;
                    var13++;
                    var14--;
                }
                continue;
            } else {
                let var34 = var12 - 1;
                if (var34 < field_9984) {
                    const var35 = arg0.field_9850[0];
                    var26 = arg0.field_9849[var35 + var34];
                    while (var34 > 3) {
                        const var36 = var35 + var34;
                        arg0.field_9849[var36] = arg0.field_9849[var36 - 1];
                        arg0.field_9849[var36 - 1] = arg0.field_9849[var36 - 2];
                        arg0.field_9849[var36 - 2] = arg0.field_9849[var36 - 3];
                        arg0.field_9849[var36 - 3] = arg0.field_9849[var36 - 4];
                        var34 -= 4;
                    }
                    while (var34 > 0) {
                        arg0.field_9849[var35 + var34] = arg0.field_9849[var35 + var34 - 1];
                        var34--;
                    }
                    arg0.field_9849[var35] = var26;
                } else {
                    let var37 = Math.floor(var34 / field_9984);
                    const var38 = var34 % field_9984;
                    let var39 = arg0.field_9850[var37] + var38;
                    var26 = arg0.field_9849[var39];
                    while (var39 > arg0.field_9850[var37]) {
                        arg0.field_9849[var39] = arg0.field_9849[var39 - 1];
                        var39--;
                    }
                    arg0.field_9850[var37]++;
                    while (var37 > 0) {
                        arg0.field_9850[var37]--;
                        arg0.field_9849[arg0.field_9850[var37]] = arg0.field_9849[arg0.field_9850[var37 - 1] + field_9984 - 1];
                        var37--;
                    }
                    arg0.field_9850[0]--;
                    arg0.field_9849[arg0.field_9850[0]] = var26;
                    if (arg0.field_9850[0] == 0) {
                        var31 = field_9983 - 1;
                        for (let var40 = 256 / field_9984 - 1; var40 >= 0; var40--) {
                            for (let var41 = field_9984 - 1; var41 >= 0; var41--) {
                                arg0.field_9849[var31] = arg0.field_9849[arg0.field_9850[var40] + var41];
                                var31--;
                            }
                            arg0.field_9850[var40] = var31 + 1;
                        }
                    }
                }
                arg0.field_9840[arg0.field_9848[var26 & 255] & 255]++;
                arg0.field_9844[var13] = arg0.field_9848[var26 & 255] & 255;
                var13++;
                if (var11 == 0) {
                    var10++;
                    var11 = field_9990;
                    var20 = arg0.field_9851[var10];
                    var21 = arg0.field_9856[var20];
                    var22 = arg0.field_9854[var20];
                    var24 = arg0.field_9855[var20];
                    var23 = arg0.base[var20];
                }
                var11--;
                var17 = var21;
                var18 = method_7533(var17, arg0);
                while (true) {
                    if (var18 <= var22![var17]) {
                        break;
                    }
                    var17++;
                    var19 = method_7532(arg0);
                    var18 = (var18 << 1) | var19;
                }
                var12 = var24![var18 - var23![var17]];
                continue;
            }
        }
        arg0.field_9831 = 0;
        arg0.field_9830 = 0;
        arg0.field_9842[0] = 0;
        for (var3 = 1; var3 <= 256; var3++) {
            arg0.field_9842[var3] = arg0.field_9840[var3 - 1];
        }
        for (var3 = 1; var3 <= 256; var3++) {
            arg0.field_9842[var3] += arg0.field_9842[var3 - 1];
        }
        for (var3 = 0; var3 < var13; var3++) {
            var26 = arg0.field_9844[var3] & 255;
            arg0.field_9844[arg0.field_9842[var26 & 255]] |= var3 << 8;
            arg0.field_9842[var26 & 255]++;
        }
        arg0.field_9838 = arg0.field_9844[arg0.field_9837] >> 8;
        arg0.field_9841 = 0;
        arg0.field_9838 = arg0.field_9844[arg0.field_9838];
        arg0.field_9839 = arg0.field_9838 & 255;
        arg0.field_9838 >>= 8;
        arg0.field_9841++;
        arg0.field_9857 = var13;
        method_7530(arg0);
        if (arg0.field_9841 == arg0.field_9857 + 1 && arg0.field_9831 == 0) {
            var25 = true;
        } else {
            var25 = false;
        }
    }
    return;
};

// 822 obf: i.bet.x
const method_7530 = (arg0: {
    // 822 obf: i._gvs
    field_9830: number;
    // 822 obf: i._gvu
    field_9831: number;
    // 822 obf: i._gwh
    field_9841: number;
    // 822 obf: i._gwf
    field_9839: number;
    // 822 obf: i._gwn
    field_9844: Uint32Array;
    // 822 obf: i._gwd
    field_9838: number;
    // 822 obf: i._gvk
    field_9825: Uint8Array | null;
    // 822 obf: i._gvm
    field_9826: number;
    // 822 obf: i._gvo
    field_9827: number;
    // 822 obf: i._gxa
    field_9857: number;
    // 822 obf: i._gvq
    field_9828: number;
    // 822 obf: i._gvr
    field_9829: number;
}): void => {
    let var1: number;
    let var2 = arg0.field_9830;
    let var3 = arg0.field_9831;
    let var4 = arg0.field_9841;
    let var5 = arg0.field_9839;
    const var6 = arg0.field_9844;
    let var7 = arg0.field_9838;
    const var8 = arg0.field_9825;
    let var9 = arg0.field_9826;
    let var10 = arg0.field_9827;
    const var11 = var10;
    const var12 = arg0.field_9857 + 1;

    _pqy: while (true) {
        if (var3 > 0) {
            while (true) {
                if (var10 == 0) {
                    break _pqy;
                }
                if (var3 == 1) {
                    break;
                }
                var8![var9] = var2;
                var3--;
                var9++;
                var10--;
            }
            if (var10 == 0) {
                var3 = 1;
                break _pqy;
            }
            var8![var9] = var2;
            var9++;
            var10--;
        }
        while (true) {
            if (var4 == var12) {
                var3 = 0;
                break _pqy;
            }
            var2 = var5 & 255;
            var7 = var6[var7];
            var1 = var7 & 255;
            var7 >>= 8;
            var4++;
            if (var1 != var5) {
                var5 = var1;
                if (var10 == 0) {
                    var3 = 1;
                    break _pqy;
                }
                var8![var9] = var2;
                var9++;
                var10--;
                continue;
            }
            if (var4 == var12) {
                if (var10 == 0) {
                    var3 = 1;
                    break _pqy;
                }
                var8![var9] = var2;
                var9++;
                var10--;
                continue;
            }
            break;
        }
        var3 = 2;
        var7 = var6[var7];
        var1 = var7 & 255;
        var7 >>= 8;
        var4++;
        if (var4 == var12) {
            continue;
        }
        if (var1 != var5) {
            var5 = var1;
            continue;
        }
        var3 = 3;
        var7 = var6[var7];
        var1 = var7 & 255;
        var7 >>= 8;
        var4++;
        if (var4 == var12) {
            continue;
        }
        if (var1 != var5) {
            var5 = var1;
            continue;
        }
        var7 = var6[var7];
        var1 = var7 & 255;
        var7 >>= 8;
        var4++;
        var3 = (var1 & 255) + 4;
        var7 = var6[var7];
        var5 = var7 & 255;
        var7 >>= 8;
        var4++;
    }
    const var13 = arg0.field_9828;
    arg0.field_9828 += var11 - var10;
    if (arg0.field_9828 < var13) {
        arg0.field_9829++;
    }
    arg0.field_9830 = var2;
    arg0.field_9831 = var3;
    arg0.field_9841 = var4;
    arg0.field_9839 = var5;
    arg0.field_9844 = var6;
    arg0.field_9838 = var7;
    arg0.field_9825 = var8;
    arg0.field_9826 = var9;
    arg0.field_9827 = var10;
};

// 822 obf: i.bet.C
const method_7531 = (arg0: {
    // 822 obf: i._gvx
    field_9834: number;
    // 822 obf: i._gvw
    field_9833: number;
    // 822 obf: i._gve
    field_9820: Uint8Array | null;
    // 822 obf: i._gvf
    field_9821: number;
    // 822 obf: i._gvg
    field_9822: number;
    // 822 obf: i._gvh
    field_9823: number;
    // 822 obf: i._gvi
    field_9824: number;
}): number => method_7533(8, arg0);

// 822 obf: i.bet.v
const method_7532 = (arg0: {
    // 822 obf: i._gvx
    field_9834: number;
    // 822 obf: i._gvw
    field_9833: number;
    // 822 obf: i._gve
    field_9820: Uint8Array | null;
    // 822 obf: i._gvf
    field_9821: number;
    // 822 obf: i._gvg
    field_9822: number;
    // 822 obf: i._gvh
    field_9823: number;
    // 822 obf: i._gvi
    field_9824: number;
}): number => method_7533(1, arg0);

// 822 obf: i.bet.m
const method_7533 = (
    arg0: number,
    arg1: {
        // 822 obf: i._gvx
        field_9834: number;
        // 822 obf: i._gvw
        field_9833: number;
        // 822 obf: i._gve
        field_9820: Uint8Array | null;
        // 822 obf: i._gvf
        field_9821: number;
        // 822 obf: i._gvg
        field_9822: number;
        // 822 obf: i._gvh
        field_9823: number;
        // 822 obf: i._gvi
        field_9824: number;
    }
) => {
    while (true) {
        if (arg1.field_9834 >= arg0) {
            const var1 = (arg1.field_9833 >> (arg1.field_9834 - arg0)) & ((1 << arg0) - 1);
            arg1.field_9834 -= arg0;
            return var1;
        }
        arg1.field_9833 = (arg1.field_9833 << 8) | (arg1.field_9820![arg1.field_9821] & 255);
        arg1.field_9834 += 8;
        arg1.field_9821++;
        arg1.field_9822--;
        arg1.field_9823++;
        if (arg1.field_9823 == 0) {
            arg1.field_9824++;
        }
    }
};

// 822 obf: i.bet.j
const method_7534 = (arg0: {
    // 822 obf: i._gwo
    field_9845: number;
    // 822 obf: i._gwp
    field_9846: boolean[];
    // 822 obf: i._gwr
    field_9848: number[];
}): void => {
    arg0.field_9845 = 0;
    for (let var1 = 0; var1 < 256; var1++) {
        if (arg0.field_9846[var1]) {
            arg0.field_9848[arg0.field_9845] = var1 & 255;
            arg0.field_9845++;
        }
    }
};

// 822 obf: i.bet.g
const method_7535 = (arg0: number[], arg1: number[], arg2: number[], arg3: number[], arg4: number, arg5: number, arg6: number): void => {
    let var1 = 0;
    for (let var2 = arg4; var2 <= arg5; var2++) {
        for (let var3 = 0; var3 < arg6; var3++) {
            if (arg3[var3] == var2) {
                arg2[var1] = var3;
                var1++;
            }
        }
    }
    for (let var2 = 0; var2 < field_9986; var2++) {
        arg1[var2] = 0;
    }
    for (let var2 = 0; var2 < arg6; var2++) {
        arg1[arg3[var2] + 1]++;
    }
    for (let var2 = 1; var2 < field_9986; var2++) {
        arg1[var2] += arg1[var2 - 1];
    }
    for (let var2 = 0; var2 < field_9986; var2++) {
        arg0[var2] = 0;
    }
    let var4 = 0;
    for (let var2 = arg4; var2 <= arg5; var2++) {
        var4 += arg1[var2 + 1] - arg1[var2];
        arg0[var2] = var4 - 1;
        var4 <<= 1;
    }
    for (let var2 = arg4 + 1; var2 <= arg5; var2++) {
        arg1[var2] = ((arg0[var2 - 1] + 1) << 1) - arg1[var2];
    }
};
