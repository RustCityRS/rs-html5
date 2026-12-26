import { Bz2State } from './Bz2State';

// 855 obf: i.bgq.b
let method_7530: (arg0: {
    // 855 obf: i._gwh
    field_9814: number;
    // 855 obf: i._gwv
    field_9823: Uint32Array;
    // 855 obf: i._gwj
    field_9815: number;
    // 855 obf: i._gwc
    field_9811: boolean;
    // 855 obf: i._gwl
    field_9816: number;
    // 855 obf: i._gwy
    field_9826: boolean[];
    // 855 obf: i._gwx
    field_9825: boolean[];
    // 855 obf: i._gww
    field_9824: number;
    // 855 obf: i._gxf
    field_9831: number[];
    // 855 obf: i._gxe
    field_9830: number[];
    // 855 obf: i._ekw
    field_9832: number[][];
    // 855 obf: i._gxg
    field_9833: number[][];
    // 855 obf: i._civ
    base: number[][];
    // 855 obf: i._gxi
    field_9834: number[][];
    // 855 obf: i._gxj
    field_9835: number[];
    // 855 obf: i._gwo
    field_9819: number[];
    // 855 obf: i._gxb
    field_9828: number[];
    // 855 obf: i._gxd
    field_9829: number[];
    // 855 obf: i._gwz
    field_9827: number[];
    // 855 obf: i._gwb
    field_9810: number;
    // 855 obf: i._gwa
    field_9809: number;
    // 855 obf: i._gws
    field_9821: number[];
    // 855 obf: i._gwm
    field_9817: number;
    // 855 obf: i._gwq
    field_9820: number;
    // 855 obf: i._gwn
    field_9818: number;
    // 855 obf: i._gxk
    field_9836: number;
    // 855 obf: i._gvr
    field_9804: Uint8Array | null;
    // 855 obf: i._gvt
    field_9805: number;
    // 855 obf: i._gvv
    field_9806: number;
    // 855 obf: i._gvx
    field_9807: number;
    // 855 obf: i._gvy
    field_9808: number;
    // 855 obf: i._gwf
    field_9813: number;
    // 855 obf: i._gwd
    field_9812: number;
    // 855 obf: i._gvj
    field_9799: Uint8Array | null;
    // 855 obf: i._gvl
    field_9800: number;
    // 855 obf: i._gvn
    field_9801: number;
    // 855 obf: i._gvo
    field_9802: number;
    // 855 obf: i._gvq
    field_9803: number;
}) => void;

// 855 obf: i.bgq.z
const field_9993 = 1;
// 855 obf: i.bgq.k
const field_9994 = 2;
// 855 obf: i.bgq.o
const field_9995 = 10;
// 855 obf: i.bgq.r
const field_9996 = 14;
// 855 obf: i.bgq.D
const field_9997 = 0;
// 855 obf: i.bgq.s
const field_9998 = 4;
// 855 obf: i.bgq.i
const field_9999 = 4096;
// 855 obf: i.bgq.c
const field_10000 = 16;
// 855 obf: i.bgq.A
const field_10001 = 258;
// 855 obf: i.bgq.n
const field_10002 = 23;
// 855 obf: i.bgq.h
const field_10003 = 0;
// 855 obf: i.bgq.e
const field_10004 = 1;
// 855 obf: i.bgq.y
const field_10005 = 6;
// 855 obf: i.bgq.q
const field_10006 = 50;
// 855 obf: i.bgq.d
const field_10007 = 4;
// 855 obf: i.bgq.B
const field_10008 = 2 + 9e5 / field_10006;
// 855 obf: i.bgq.a
const field_10009 = new Bz2State();
// 855 obf: i.bgq.t
// 855 obf: i.bgq
export class Bz2Decoder {
    private constructor() {}

    // 855 obf: i.bgq.v
    // 855 obf: i.bgq._dzj
    static decompress(arg0: ArrayBuffer, arg1: number, arg2: ArrayBuffer, arg3: number, arg4: number): number {
        (field_10009.field_9799 as Uint8Array<ArrayBuffer> | null) = new Uint8Array(arg2);
        field_10009.field_9800 = arg4;
        (field_10009.field_9804 as Uint8Array<ArrayBuffer> | null) = new Uint8Array(arg0);
        field_10009.field_9805 = 0;
        (field_10009.field_9801 as number | null) = arg3;
        (field_10009.field_9806 as number | null) = arg1;
        (field_10009.field_9813 as number | null) = 0;
        (field_10009.field_9812 as number | null) = 0;
        (field_10009.field_9802 as number | null) = 0;
        (field_10009.field_9803 as number | null) = 0;
        (field_10009.field_9807 as number | null) = 0;
        (field_10009.field_9808 as number | null) = 0;
        (field_10009.field_9815 as number | null) = 0;
        (method_7530 as ((arg0: typeof field_10009) => void) & typeof method_7530)(field_10009);
        arg1 -= field_10009.field_9806!;
        field_10009.field_9799 = null;
        field_10009.field_9804 = null;
        return arg1;
    }
}

// 855 obf: i.bgq.b
method_7530 = (arg0) => {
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
    arg0.field_9814 = 1;
    if (arg0.field_9823 === null) {
        arg0.field_9823 = new Uint32Array(new ArrayBuffer(arg0.field_9814 * 1e5 * 4));
    }
    let var25 = true;
    while (var25) {
        let var26 = method_7533(arg0);
        if (var26 == 23) {
            return;
        }
        var26 = method_7533(arg0);
        var26 = method_7533(arg0);
        var26 = method_7533(arg0);
        var26 = method_7533(arg0);
        var26 = method_7533(arg0);
        arg0.field_9815++;
        var26 = method_7533(arg0);
        var26 = method_7533(arg0);
        var26 = method_7533(arg0);
        var26 = method_7533(arg0);
        var26 = method_7534(arg0);
        if (var26 != 0) {
            arg0.field_9811 = true;
        } else {
            arg0.field_9811 = false;
        }
        arg0.field_9816 = 0;
        var26 = method_7533(arg0);
        arg0.field_9816 = (arg0.field_9816 << 8) | (var26 & 255);
        var26 = method_7533(arg0);
        arg0.field_9816 = (arg0.field_9816 << 8) | (var26 & 255);
        var26 = method_7533(arg0);
        arg0.field_9816 = (arg0.field_9816 << 8) | (var26 & 255);
        for (var3 = 0; var3 < 16; var3++) {
            var26 = method_7534(arg0);
            if (var26 == 1) {
                arg0.field_9826[var3] = true;
            } else {
                arg0.field_9826[var3] = false;
            }
        }
        for (var3 = 0; var3 < 256; var3++) {
            arg0.field_9825[var3] = false;
        }
        for (var3 = 0; var3 < 16; var3++) {
            if (arg0.field_9826[var3]) {
                for (var4 = 0; var4 < 16; var4++) {
                    var26 = method_7534(arg0);
                    if (var26 == 1) {
                        arg0.field_9825[var3 * 16 + var4] = true;
                    }
                }
            }
        }
        method_7536(arg0);
        var6 = arg0.field_9824 + 2;
        var7 = method_7535(3, arg0);
        var8 = method_7535(15, arg0);
        for (var3 = 0; var3 < var8; var3++) {
            var4 = 0;
            while (true) {
                var26 = method_7534(arg0);
                if (var26 == 0) {
                    break;
                }
                var4++;
            }
            arg0.field_9831[var3] = var4 & 255;
        }
        const var27 = new Uint8Array(new ArrayBuffer(field_10005));

        for (let var28 = 0; var28 < var7; var28++) {
            var27[var28] = var28;
        }
        for (var3 = 0; var3 < var8; var3++) {
            let var29 = arg0.field_9831[var3];
            const var30 = var27[var29];
            while (var29 > 0) {
                var27[var29] = var27[var29 - 1];
                var29--;
            }
            var27[0] = var30;
            arg0.field_9830[var3] = var30;
        }
        for (var5 = 0; var5 < var7; var5++) {
            var16 = method_7535(5, arg0);
            for (var3 = 0; var3 < var6; var3++) {
                while (true) {
                    var26 = method_7534(arg0);
                    if (var26 == 0) {
                        break;
                    }
                    var26 = method_7534(arg0);
                    if (var26 == 0) {
                        var16++;
                    } else {
                        var16--;
                    }
                }
                arg0.field_9832[var5][var3] = var16;
            }
        }
        for (var5 = 0; var5 < var7; var5++) {
            let var1 = 32;
            let var2 = 0;
            for (var3 = 0; var3 < var6; var3++) {
                if (arg0.field_9832[var5][var3] > var2) {
                    var2 = arg0.field_9832[var5][var3];
                }
                if (arg0.field_9832[var5][var3] < var1) {
                    var1 = arg0.field_9832[var5][var3];
                }
            }
            method_7537(arg0.field_9833[var5], arg0.base[var5], arg0.field_9834[var5], arg0.field_9832[var5], var1, var2, var6);
            arg0.field_9835[var5] = var1;
        }
        var9 = arg0.field_9824 + 1;
        var10 = -1;
        var11 = 0;
        for (var3 = 0; var3 <= 255; var3++) {
            arg0.field_9819[var3] = 0;
        }
        let var31 = field_9999 - 1;
        for (let var32 = 256 / field_10000 - 1; var32 >= 0; var32--) {
            for (let var33 = field_10000 - 1; var33 >= 0; var33--) {
                arg0.field_9828[var31] = (var32 * field_10000 + var33) & 255;
                var31--;
            }
            arg0.field_9829[var32] = var31 + 1;
        }
        var13 = 0;
        if (var11 == 0) {
            var10++;
            var11 = field_10006;
            var20 = arg0.field_9830[var10];
            var21 = arg0.field_9835[var20];
            var22 = arg0.field_9833[var20];
            var24 = arg0.field_9834[var20];
            var23 = arg0.base[var20];
        }
        var11--;
        var17 = var21;
        var18 = method_7535(var17, arg0);
        while (true) {
            if (var18 <= var22![var17]) {
                break;
            }
            var17++;
            var19 = method_7534(arg0);
            var18 = (var18 << 1) | var19;
        }
        var12 = var24![var18 - var23![var17]];
        while (true) {
            if (var12 == var9) {
                break;
            }
            if (var12 == field_10003 || var12 == field_10004) {
                var14 = -1;
                var15 = 1;
                do {
                    if (var12 == field_10003) {
                        var14 = var14 + 1 * var15;
                    } else if (var12 == field_10004) {
                        var14 = var14 + 2 * var15;
                    }

                    var15 = var15 * 2;
                    if (var11 == 0) {
                        var10++;
                        var11 = field_10006;
                        var20 = arg0.field_9830[var10];
                        var21 = arg0.field_9835[var20];
                        var22 = arg0.field_9833[var20];
                        var24 = arg0.field_9834[var20];
                        var23 = arg0.base[var20];
                    }
                    var11--;
                    var17 = var21;
                    var18 = method_7535(var17, arg0);
                    while (true) {
                        if (var18 <= var22![var17]) {
                            break;
                        }
                        var17++;
                        var19 = method_7534(arg0);
                        var18 = (var18 << 1) | var19;
                    }
                    var12 = var24![var18 - var23![var17]];
                } while (var12 == field_10003 || var12 == field_10004);
                var14++;
                var26 = arg0.field_9827[arg0.field_9828[arg0.field_9829[0]] & 255];
                arg0.field_9819[var26 & 255] += var14;
                while (var14 > 0) {
                    arg0.field_9823[var13] = var26 & 255;
                    var13++;
                    var14--;
                }
                continue;
            } else {
                let var34 = var12 - 1;
                if (var34 < field_10000) {
                    const var35 = arg0.field_9829[0];
                    var26 = arg0.field_9828[var35 + var34];
                    while (var34 > 3) {
                        const var36 = var35 + var34;
                        arg0.field_9828[var36] = arg0.field_9828[var36 - 1];
                        arg0.field_9828[var36 - 1] = arg0.field_9828[var36 - 2];
                        arg0.field_9828[var36 - 2] = arg0.field_9828[var36 - 3];
                        arg0.field_9828[var36 - 3] = arg0.field_9828[var36 - 4];
                        var34 -= 4;
                    }
                    while (var34 > 0) {
                        arg0.field_9828[var35 + var34] = arg0.field_9828[var35 + var34 - 1];
                        var34--;
                    }
                    arg0.field_9828[var35] = var26;
                } else {
                    let var37 = Math.floor(var34 / field_10000);
                    const var38 = var34 % field_10000;
                    let var39 = arg0.field_9829[var37] + var38;
                    var26 = arg0.field_9828[var39];
                    while (var39 > arg0.field_9829[var37]) {
                        arg0.field_9828[var39] = arg0.field_9828[var39 - 1];
                        var39--;
                    }
                    arg0.field_9829[var37]++;
                    while (var37 > 0) {
                        arg0.field_9829[var37]--;
                        arg0.field_9828[arg0.field_9829[var37]] = arg0.field_9828[arg0.field_9829[var37 - 1] + field_10000 - 1];
                        var37--;
                    }
                    arg0.field_9829[0]--;
                    arg0.field_9828[arg0.field_9829[0]] = var26;
                    if (arg0.field_9829[0] == 0) {
                        var31 = field_9999 - 1;
                        for (let var40 = 256 / field_10000 - 1; var40 >= 0; var40--) {
                            for (let var41 = field_10000 - 1; var41 >= 0; var41--) {
                                arg0.field_9828[var31] = arg0.field_9828[arg0.field_9829[var40] + var41];
                                var31--;
                            }
                            arg0.field_9829[var40] = var31 + 1;
                        }
                    }
                }
                arg0.field_9819[arg0.field_9827[var26 & 255] & 255]++;
                arg0.field_9823[var13] = arg0.field_9827[var26 & 255] & 255;
                var13++;
                if (var11 == 0) {
                    var10++;
                    var11 = field_10006;
                    var20 = arg0.field_9830[var10];
                    var21 = arg0.field_9835[var20];
                    var22 = arg0.field_9833[var20];
                    var24 = arg0.field_9834[var20];
                    var23 = arg0.base[var20];
                }
                var11--;
                var17 = var21;
                var18 = method_7535(var17, arg0);
                while (true) {
                    if (var18 <= var22![var17]) {
                        break;
                    }
                    var17++;
                    var19 = method_7534(arg0);
                    var18 = (var18 << 1) | var19;
                }
                var12 = var24![var18 - var23![var17]];
                continue;
            }
        }
        arg0.field_9810 = 0;
        arg0.field_9809 = 0;
        arg0.field_9821[0] = 0;
        for (var3 = 1; var3 <= 256; var3++) {
            arg0.field_9821[var3] = arg0.field_9819[var3 - 1];
        }
        for (var3 = 1; var3 <= 256; var3++) {
            arg0.field_9821[var3] += arg0.field_9821[var3 - 1];
        }
        for (var3 = 0; var3 < var13; var3++) {
            var26 = arg0.field_9823[var3] & 255;
            arg0.field_9823[arg0.field_9821[var26 & 255]] |= var3 << 8;
            arg0.field_9821[var26 & 255]++;
        }
        arg0.field_9817 = arg0.field_9823[arg0.field_9816] >> 8;
        arg0.field_9820 = 0;
        arg0.field_9817 = arg0.field_9823[arg0.field_9817];
        arg0.field_9818 = arg0.field_9817 & 255;
        arg0.field_9817 >>= 8;
        arg0.field_9820++;
        arg0.field_9836 = var13;
        method_7532(arg0);
        if (arg0.field_9820 == arg0.field_9836 + 1 && arg0.field_9810 == 0) {
            var25 = true;
        } else {
            var25 = false;
        }
    }
    return;
};

// 855 obf: i.bgq.x
const method_7532 = (arg0: {
    // 855 obf: i._gwa
    field_9809: number;
    // 855 obf: i._gwb
    field_9810: number;
    // 855 obf: i._gwq
    field_9820: number;
    // 855 obf: i._gwn
    field_9818: number;
    // 855 obf: i._gwv
    field_9823: Uint32Array;
    // 855 obf: i._gwm
    field_9817: number;
    // 855 obf: i._gvr
    field_9804: Uint8Array | null;
    // 855 obf: i._gvt
    field_9805: number;
    // 855 obf: i._gvv
    field_9806: number;
    // 855 obf: i._gxk
    field_9836: number;
    // 855 obf: i._gvx
    field_9807: number;
    // 855 obf: i._gvy
    field_9808: number;
}): void => {
    let var1: number;
    let var2 = arg0.field_9809;
    let var3 = arg0.field_9810;
    let var4 = arg0.field_9820;
    let var5 = arg0.field_9818;
    const var6 = arg0.field_9823;
    let var7 = arg0.field_9817;
    const var8 = arg0.field_9804;
    let var9 = arg0.field_9805;
    let var10 = arg0.field_9806;
    const var11 = var10;
    const var12 = arg0.field_9836 + 1;

    _qaa: while (true) {
        if (var3 > 0) {
            while (true) {
                if (var10 == 0) {
                    break _qaa;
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
                break _qaa;
            }
            var8![var9] = var2;
            var9++;
            var10--;
        }
        while (true) {
            if (var4 == var12) {
                var3 = 0;
                break _qaa;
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
                    break _qaa;
                }
                var8![var9] = var2;
                var9++;
                var10--;
                continue;
            }
            if (var4 == var12) {
                if (var10 == 0) {
                    var3 = 1;
                    break _qaa;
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
    const var13 = arg0.field_9807;
    arg0.field_9807 += var11 - var10;
    if (arg0.field_9807 < var13) {
        arg0.field_9808++;
    }
    arg0.field_9809 = var2;
    arg0.field_9810 = var3;
    arg0.field_9820 = var4;
    arg0.field_9818 = var5;
    arg0.field_9823 = var6;
    arg0.field_9817 = var7;
    arg0.field_9804 = var8;
    arg0.field_9805 = var9;
    arg0.field_9806 = var10;
};

// 855 obf: i.bgq.C
const method_7533 = (arg0: {
    // 855 obf: i._gwf
    field_9813: number;
    // 855 obf: i._gwd
    field_9812: number;
    // 855 obf: i._gvj
    field_9799: Uint8Array | null;
    // 855 obf: i._gvl
    field_9800: number;
    // 855 obf: i._gvn
    field_9801: number;
    // 855 obf: i._gvo
    field_9802: number;
    // 855 obf: i._gvq
    field_9803: number;
}): number => method_7535(8, arg0);

// 855 obf: i.bgq.u
const method_7534 = (arg0: {
    // 855 obf: i._gwf
    field_9813: number;
    // 855 obf: i._gwd
    field_9812: number;
    // 855 obf: i._gvj
    field_9799: Uint8Array | null;
    // 855 obf: i._gvl
    field_9800: number;
    // 855 obf: i._gvn
    field_9801: number;
    // 855 obf: i._gvo
    field_9802: number;
    // 855 obf: i._gvq
    field_9803: number;
}): number => method_7535(1, arg0);

// 855 obf: i.bgq.m
const method_7535 = (
    arg0: number,
    arg1: {
        // 855 obf: i._gwf
        field_9813: number;
        // 855 obf: i._gwd
        field_9812: number;
        // 855 obf: i._gvj
        field_9799: Uint8Array | null;
        // 855 obf: i._gvl
        field_9800: number;
        // 855 obf: i._gvn
        field_9801: number;
        // 855 obf: i._gvo
        field_9802: number;
        // 855 obf: i._gvq
        field_9803: number;
    }
) => {
    while (true) {
        if (arg1.field_9813 >= arg0) {
            const var1 = (arg1.field_9812 >> (arg1.field_9813 - arg0)) & ((1 << arg0) - 1);
            arg1.field_9813 -= arg0;
            return var1;
        }
        arg1.field_9812 = (arg1.field_9812 << 8) | (arg1.field_9799![arg1.field_9800] & 255);
        arg1.field_9813 += 8;
        arg1.field_9800++;
        arg1.field_9801--;
        arg1.field_9802++;
        if (arg1.field_9802 == 0) {
            arg1.field_9803++;
        }
    }
};

// 855 obf: i.bgq.j
const method_7536 = (arg0: {
    // 855 obf: i._gww
    field_9824: number;
    // 855 obf: i._gwx
    field_9825: boolean[];
    // 855 obf: i._gwz
    field_9827: number[];
}): void => {
    arg0.field_9824 = 0;
    for (let var1 = 0; var1 < 256; var1++) {
        if (arg0.field_9825[var1]) {
            arg0.field_9827[arg0.field_9824] = var1 & 255;
            arg0.field_9824++;
        }
    }
};

// 855 obf: i.bgq.g
const method_7537 = (arg0: number[], arg1: number[], arg2: number[], arg3: number[], arg4: number, arg5: number, arg6: number): void => {
    let var1 = 0;
    for (let var2 = arg4; var2 <= arg5; var2++) {
        for (let var3 = 0; var3 < arg6; var3++) {
            if (arg3[var3] == var2) {
                arg2[var1] = var3;
                var1++;
            }
        }
    }
    for (let var2 = 0; var2 < field_10002; var2++) {
        arg1[var2] = 0;
    }
    for (let var2 = 0; var2 < arg6; var2++) {
        arg1[arg3[var2] + 1]++;
    }
    for (let var2 = 1; var2 < field_10002; var2++) {
        arg1[var2] += arg1[var2 - 1];
    }
    for (let var2 = 0; var2 < field_10002; var2++) {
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
