import { Bz2State } from './Bz2State';

// 854 obf: h.bgc.b
let method_7446: (arg0: {
    // 854 obf: h._gvz
    field_9793: number;
    // 854 obf: h._gwp
    field_9802: Uint32Array;
    // 854 obf: h._gwb
    field_9794: number;
    // 854 obf: h._gvu
    field_9790: boolean;
    // 854 obf: h._gwd
    field_9795: number;
    // 854 obf: h._gwt
    field_9805: boolean[];
    // 854 obf: h._gwr
    field_9804: boolean[];
    // 854 obf: h._gwq
    field_9803: number;
    // 854 obf: h._gwz
    field_9810: number[];
    // 854 obf: h._gwy
    field_9809: number[];
    // 854 obf: h._ely
    field_9811: number[][];
    // 854 obf: h._gxb
    field_9812: number[][];
    // 854 obf: h._cjl
    base: number[][];
    // 854 obf: h._gxd
    field_9813: number[][];
    // 854 obf: h._gxf
    field_9814: number[];
    // 854 obf: h._gwj
    field_9798: number[];
    // 854 obf: h._gwv
    field_9807: number[];
    // 854 obf: h._gww
    field_9808: number[];
    // 854 obf: h._gwu
    field_9806: number[];
    // 854 obf: h._gvt
    field_9789: number;
    // 854 obf: h._gvs
    field_9788: number;
    // 854 obf: h._gwm
    field_9800: number[];
    // 854 obf: h._gwf
    field_9796: number;
    // 854 obf: h._gwk
    field_9799: number;
    // 854 obf: h._gwh
    field_9797: number;
    // 854 obf: h._gxg
    field_9815: number;
    // 854 obf: h._gvj
    field_9783: Uint8Array | null;
    // 854 obf: h._gvl
    field_9784: number;
    // 854 obf: h._gvn
    field_9785: number;
    // 854 obf: h._gvp
    field_9786: number;
    // 854 obf: h._gvq
    field_9787: number;
    // 854 obf: h._gvx
    field_9792: number;
    // 854 obf: h._gvw
    field_9791: number;
    // 854 obf: h._gvd
    field_9778: Uint8Array | null;
    // 854 obf: h._gve
    field_9779: number;
    // 854 obf: h._gvf
    field_9780: number;
    // 854 obf: h._gvg
    field_9781: number;
    // 854 obf: h._gvi
    field_9782: number;
}) => void;

// 854 obf: h.bgc.z
const field_9883 = 1;
// 854 obf: h.bgc.j
const field_9884 = 2;
// 854 obf: h.bgc.q
const field_9885 = 10;
// 854 obf: h.bgc.s
const field_9886 = 14;
// 854 obf: h.bgc.D
const field_9887 = 0;
// 854 obf: h.bgc.t
const field_9888 = 4;
// 854 obf: h.bgc.h
const field_9889 = 4096;
// 854 obf: h.bgc.o
const field_9890 = 16;
// 854 obf: h.bgc.A
const field_9891 = 258;
// 854 obf: h.bgc.n
const field_9892 = 23;
// 854 obf: h.bgc.g
const field_9893 = 0;
// 854 obf: h.bgc.d
const field_9894 = 1;
// 854 obf: h.bgc.y
const field_9895 = 6;
// 854 obf: h.bgc.r
const field_9896 = 50;
// 854 obf: h.bgc.c
const field_9897 = 4;
// 854 obf: h.bgc.B
const field_9898 = 2 + 9e5 / field_9896;
// 854 obf: h.bgc.a
const field_9899 = new Bz2State();
// 854 obf: h.bgc.u
// 854 obf: h.bgc
export class Bz2Decoder {
    private constructor() {}

    // 854 obf: h.bgc.m
    // 854 obf: h.bgc._dzz
    static decompress(arg0: ArrayBuffer, arg1: number, arg2: ArrayBuffer, arg3: number, arg4: number): number {
        (field_9899.field_9778 as Uint8Array<ArrayBuffer> | null) = new Uint8Array(arg2);
        field_9899.field_9779 = arg4;
        (field_9899.field_9783 as Uint8Array<ArrayBuffer> | null) = new Uint8Array(arg0);
        field_9899.field_9784 = 0;
        (field_9899.field_9780 as number | null) = arg3;
        (field_9899.field_9785 as number | null) = arg1;
        (field_9899.field_9792 as number | null) = 0;
        (field_9899.field_9791 as number | null) = 0;
        (field_9899.field_9781 as number | null) = 0;
        (field_9899.field_9782 as number | null) = 0;
        (field_9899.field_9786 as number | null) = 0;
        (field_9899.field_9787 as number | null) = 0;
        (field_9899.field_9794 as number | null) = 0;
        (method_7446 as ((arg0: typeof field_9899) => void) & typeof method_7446)(field_9899);
        arg1 -= field_9899.field_9785!;
        field_9899.field_9778 = null;
        field_9899.field_9783 = null;
        return arg1;
    }
}

// 854 obf: h.bgc.b
method_7446 = (arg0) => {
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
    arg0.field_9793 = 1;
    if (arg0.field_9802 === null) {
        arg0.field_9802 = new Uint32Array(new ArrayBuffer(arg0.field_9793 * 1e5 * 4));
    }
    let var25 = true;
    while (var25) {
        let var26 = method_7449(arg0);
        if (var26 == 23) {
            return;
        }
        var26 = method_7449(arg0);
        var26 = method_7449(arg0);
        var26 = method_7449(arg0);
        var26 = method_7449(arg0);
        var26 = method_7449(arg0);
        arg0.field_9794++;
        var26 = method_7449(arg0);
        var26 = method_7449(arg0);
        var26 = method_7449(arg0);
        var26 = method_7449(arg0);
        var26 = method_7450(arg0);
        if (var26 != 0) {
            arg0.field_9790 = true;
        } else {
            arg0.field_9790 = false;
        }
        arg0.field_9795 = 0;
        var26 = method_7449(arg0);
        arg0.field_9795 = (arg0.field_9795 << 8) | (var26 & 255);
        var26 = method_7449(arg0);
        arg0.field_9795 = (arg0.field_9795 << 8) | (var26 & 255);
        var26 = method_7449(arg0);
        arg0.field_9795 = (arg0.field_9795 << 8) | (var26 & 255);
        for (var3 = 0; var3 < 16; var3++) {
            var26 = method_7450(arg0);
            if (var26 == 1) {
                arg0.field_9805[var3] = true;
            } else {
                arg0.field_9805[var3] = false;
            }
        }
        for (var3 = 0; var3 < 256; var3++) {
            arg0.field_9804[var3] = false;
        }
        for (var3 = 0; var3 < 16; var3++) {
            if (arg0.field_9805[var3]) {
                for (var4 = 0; var4 < 16; var4++) {
                    var26 = method_7450(arg0);
                    if (var26 == 1) {
                        arg0.field_9804[var3 * 16 + var4] = true;
                    }
                }
            }
        }
        method_7452(arg0);
        var6 = arg0.field_9803 + 2;
        var7 = method_7451(3, arg0);
        var8 = method_7451(15, arg0);
        for (var3 = 0; var3 < var8; var3++) {
            var4 = 0;
            while (true) {
                var26 = method_7450(arg0);
                if (var26 == 0) {
                    break;
                }
                var4++;
            }
            arg0.field_9810[var3] = var4 & 255;
        }
        const var27 = new Uint8Array(new ArrayBuffer(field_9895));

        for (let var28 = 0; var28 < var7; var28++) {
            var27[var28] = var28;
        }
        for (var3 = 0; var3 < var8; var3++) {
            let var29 = arg0.field_9810[var3];
            const var30 = var27[var29];
            while (var29 > 0) {
                var27[var29] = var27[var29 - 1];
                var29--;
            }
            var27[0] = var30;
            arg0.field_9809[var3] = var30;
        }
        for (var5 = 0; var5 < var7; var5++) {
            var16 = method_7451(5, arg0);
            for (var3 = 0; var3 < var6; var3++) {
                while (true) {
                    var26 = method_7450(arg0);
                    if (var26 == 0) {
                        break;
                    }
                    var26 = method_7450(arg0);
                    if (var26 == 0) {
                        var16++;
                    } else {
                        var16--;
                    }
                }
                arg0.field_9811[var5][var3] = var16;
            }
        }
        for (var5 = 0; var5 < var7; var5++) {
            let var1 = 32;
            let var2 = 0;
            for (var3 = 0; var3 < var6; var3++) {
                if (arg0.field_9811[var5][var3] > var2) {
                    var2 = arg0.field_9811[var5][var3];
                }
                if (arg0.field_9811[var5][var3] < var1) {
                    var1 = arg0.field_9811[var5][var3];
                }
            }
            method_7453(arg0.field_9812[var5], arg0.base[var5], arg0.field_9813[var5], arg0.field_9811[var5], var1, var2, var6);
            arg0.field_9814[var5] = var1;
        }
        var9 = arg0.field_9803 + 1;
        var10 = -1;
        var11 = 0;
        for (var3 = 0; var3 <= 255; var3++) {
            arg0.field_9798[var3] = 0;
        }
        let var31 = field_9889 - 1;
        for (let var32 = 256 / field_9890 - 1; var32 >= 0; var32--) {
            for (let var33 = field_9890 - 1; var33 >= 0; var33--) {
                arg0.field_9807[var31] = (var32 * field_9890 + var33) & 255;
                var31--;
            }
            arg0.field_9808[var32] = var31 + 1;
        }
        var13 = 0;
        if (var11 == 0) {
            var10++;
            var11 = field_9896;
            var20 = arg0.field_9809[var10];
            var21 = arg0.field_9814[var20];
            var22 = arg0.field_9812[var20];
            var24 = arg0.field_9813[var20];
            var23 = arg0.base[var20];
        }
        var11--;
        var17 = var21;
        var18 = method_7451(var17, arg0);
        while (true) {
            if (var18 <= var22![var17]) {
                break;
            }
            var17++;
            var19 = method_7450(arg0);
            var18 = (var18 << 1) | var19;
        }
        var12 = var24![var18 - var23![var17]];
        while (true) {
            if (var12 == var9) {
                break;
            }
            if (var12 == field_9893 || var12 == field_9894) {
                var14 = -1;
                var15 = 1;
                do {
                    if (var12 == field_9893) {
                        var14 = var14 + 1 * var15;
                    } else if (var12 == field_9894) {
                        var14 = var14 + 2 * var15;
                    }

                    var15 = var15 * 2;
                    if (var11 == 0) {
                        var10++;
                        var11 = field_9896;
                        var20 = arg0.field_9809[var10];
                        var21 = arg0.field_9814[var20];
                        var22 = arg0.field_9812[var20];
                        var24 = arg0.field_9813[var20];
                        var23 = arg0.base[var20];
                    }
                    var11--;
                    var17 = var21;
                    var18 = method_7451(var17, arg0);
                    while (true) {
                        if (var18 <= var22![var17]) {
                            break;
                        }
                        var17++;
                        var19 = method_7450(arg0);
                        var18 = (var18 << 1) | var19;
                    }
                    var12 = var24![var18 - var23![var17]];
                } while (var12 == field_9893 || var12 == field_9894);
                var14++;
                var26 = arg0.field_9806[arg0.field_9807[arg0.field_9808[0]] & 255];
                arg0.field_9798[var26 & 255] += var14;
                while (var14 > 0) {
                    arg0.field_9802[var13] = var26 & 255;
                    var13++;
                    var14--;
                }
                continue;
            } else {
                let var34 = var12 - 1;
                if (var34 < field_9890) {
                    const var35 = arg0.field_9808[0];
                    var26 = arg0.field_9807[var35 + var34];
                    while (var34 > 3) {
                        const var36 = var35 + var34;
                        arg0.field_9807[var36] = arg0.field_9807[var36 - 1];
                        arg0.field_9807[var36 - 1] = arg0.field_9807[var36 - 2];
                        arg0.field_9807[var36 - 2] = arg0.field_9807[var36 - 3];
                        arg0.field_9807[var36 - 3] = arg0.field_9807[var36 - 4];
                        var34 -= 4;
                    }
                    while (var34 > 0) {
                        arg0.field_9807[var35 + var34] = arg0.field_9807[var35 + var34 - 1];
                        var34--;
                    }
                    arg0.field_9807[var35] = var26;
                } else {
                    let var37 = Math.floor(var34 / field_9890);
                    const var38 = var34 % field_9890;
                    let var39 = arg0.field_9808[var37] + var38;
                    var26 = arg0.field_9807[var39];
                    while (var39 > arg0.field_9808[var37]) {
                        arg0.field_9807[var39] = arg0.field_9807[var39 - 1];
                        var39--;
                    }
                    arg0.field_9808[var37]++;
                    while (var37 > 0) {
                        arg0.field_9808[var37]--;
                        arg0.field_9807[arg0.field_9808[var37]] = arg0.field_9807[arg0.field_9808[var37 - 1] + field_9890 - 1];
                        var37--;
                    }
                    arg0.field_9808[0]--;
                    arg0.field_9807[arg0.field_9808[0]] = var26;
                    if (arg0.field_9808[0] == 0) {
                        var31 = field_9889 - 1;
                        for (let var40 = 256 / field_9890 - 1; var40 >= 0; var40--) {
                            for (let var41 = field_9890 - 1; var41 >= 0; var41--) {
                                arg0.field_9807[var31] = arg0.field_9807[arg0.field_9808[var40] + var41];
                                var31--;
                            }
                            arg0.field_9808[var40] = var31 + 1;
                        }
                    }
                }
                arg0.field_9798[arg0.field_9806[var26 & 255] & 255]++;
                arg0.field_9802[var13] = arg0.field_9806[var26 & 255] & 255;
                var13++;
                if (var11 == 0) {
                    var10++;
                    var11 = field_9896;
                    var20 = arg0.field_9809[var10];
                    var21 = arg0.field_9814[var20];
                    var22 = arg0.field_9812[var20];
                    var24 = arg0.field_9813[var20];
                    var23 = arg0.base[var20];
                }
                var11--;
                var17 = var21;
                var18 = method_7451(var17, arg0);
                while (true) {
                    if (var18 <= var22![var17]) {
                        break;
                    }
                    var17++;
                    var19 = method_7450(arg0);
                    var18 = (var18 << 1) | var19;
                }
                var12 = var24![var18 - var23![var17]];
                continue;
            }
        }
        arg0.field_9789 = 0;
        arg0.field_9788 = 0;
        arg0.field_9800[0] = 0;
        for (var3 = 1; var3 <= 256; var3++) {
            arg0.field_9800[var3] = arg0.field_9798[var3 - 1];
        }
        for (var3 = 1; var3 <= 256; var3++) {
            arg0.field_9800[var3] += arg0.field_9800[var3 - 1];
        }
        for (var3 = 0; var3 < var13; var3++) {
            var26 = arg0.field_9802[var3] & 255;
            arg0.field_9802[arg0.field_9800[var26 & 255]] |= var3 << 8;
            arg0.field_9800[var26 & 255]++;
        }
        arg0.field_9796 = arg0.field_9802[arg0.field_9795] >> 8;
        arg0.field_9799 = 0;
        arg0.field_9796 = arg0.field_9802[arg0.field_9796];
        arg0.field_9797 = arg0.field_9796 & 255;
        arg0.field_9796 >>= 8;
        arg0.field_9799++;
        arg0.field_9815 = var13;
        method_7448(arg0);
        if (arg0.field_9799 == arg0.field_9815 + 1 && arg0.field_9789 == 0) {
            var25 = true;
        } else {
            var25 = false;
        }
    }
    return;
};

// 854 obf: h.bgc.x
const method_7448 = (arg0: {
    // 854 obf: h._gvs
    field_9788: number;
    // 854 obf: h._gvt
    field_9789: number;
    // 854 obf: h._gwk
    field_9799: number;
    // 854 obf: h._gwh
    field_9797: number;
    // 854 obf: h._gwp
    field_9802: Uint32Array;
    // 854 obf: h._gwf
    field_9796: number;
    // 854 obf: h._gvj
    field_9783: Uint8Array | null;
    // 854 obf: h._gvl
    field_9784: number;
    // 854 obf: h._gvn
    field_9785: number;
    // 854 obf: h._gxg
    field_9815: number;
    // 854 obf: h._gvp
    field_9786: number;
    // 854 obf: h._gvq
    field_9787: number;
}): void => {
    let var1: number;
    let var2 = arg0.field_9788;
    let var3 = arg0.field_9789;
    let var4 = arg0.field_9799;
    let var5 = arg0.field_9797;
    const var6 = arg0.field_9802;
    let var7 = arg0.field_9796;
    const var8 = arg0.field_9783;
    let var9 = arg0.field_9784;
    let var10 = arg0.field_9785;
    const var11 = var10;
    const var12 = arg0.field_9815 + 1;

    _pzi: while (true) {
        if (var3 > 0) {
            while (true) {
                if (var10 == 0) {
                    break _pzi;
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
                break _pzi;
            }
            var8![var9] = var2;
            var9++;
            var10--;
        }
        while (true) {
            if (var4 == var12) {
                var3 = 0;
                break _pzi;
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
                    break _pzi;
                }
                var8![var9] = var2;
                var9++;
                var10--;
                continue;
            }
            if (var4 == var12) {
                if (var10 == 0) {
                    var3 = 1;
                    break _pzi;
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
    const var13 = arg0.field_9786;
    arg0.field_9786 += var11 - var10;
    if (arg0.field_9786 < var13) {
        arg0.field_9787++;
    }
    arg0.field_9788 = var2;
    arg0.field_9789 = var3;
    arg0.field_9799 = var4;
    arg0.field_9797 = var5;
    arg0.field_9802 = var6;
    arg0.field_9796 = var7;
    arg0.field_9783 = var8;
    arg0.field_9784 = var9;
    arg0.field_9785 = var10;
};

// 854 obf: h.bgc.C
const method_7449 = (arg0: {
    // 854 obf: h._gvx
    field_9792: number;
    // 854 obf: h._gvw
    field_9791: number;
    // 854 obf: h._gvd
    field_9778: Uint8Array | null;
    // 854 obf: h._gve
    field_9779: number;
    // 854 obf: h._gvf
    field_9780: number;
    // 854 obf: h._gvg
    field_9781: number;
    // 854 obf: h._gvi
    field_9782: number;
}): number => method_7451(8, arg0);

// 854 obf: h.bgc.v
const method_7450 = (arg0: {
    // 854 obf: h._gvx
    field_9792: number;
    // 854 obf: h._gvw
    field_9791: number;
    // 854 obf: h._gvd
    field_9778: Uint8Array | null;
    // 854 obf: h._gve
    field_9779: number;
    // 854 obf: h._gvf
    field_9780: number;
    // 854 obf: h._gvg
    field_9781: number;
    // 854 obf: h._gvi
    field_9782: number;
}): number => method_7451(1, arg0);

// 854 obf: h.bgc.k
const method_7451 = (
    arg0: number,
    arg1: {
        // 854 obf: h._gvx
        field_9792: number;
        // 854 obf: h._gvw
        field_9791: number;
        // 854 obf: h._gvd
        field_9778: Uint8Array | null;
        // 854 obf: h._gve
        field_9779: number;
        // 854 obf: h._gvf
        field_9780: number;
        // 854 obf: h._gvg
        field_9781: number;
        // 854 obf: h._gvi
        field_9782: number;
    }
) => {
    while (true) {
        if (arg1.field_9792 >= arg0) {
            const var1 = (arg1.field_9791 >> (arg1.field_9792 - arg0)) & ((1 << arg0) - 1);
            arg1.field_9792 -= arg0;
            return var1;
        }
        arg1.field_9791 = (arg1.field_9791 << 8) | (arg1.field_9778![arg1.field_9779] & 255);
        arg1.field_9792 += 8;
        arg1.field_9779++;
        arg1.field_9780--;
        arg1.field_9781++;
        if (arg1.field_9781 == 0) {
            arg1.field_9782++;
        }
    }
};

// 854 obf: h.bgc.i
const method_7452 = (arg0: {
    // 854 obf: h._gwq
    field_9803: number;
    // 854 obf: h._gwr
    field_9804: boolean[];
    // 854 obf: h._gwu
    field_9806: number[];
}): void => {
    arg0.field_9803 = 0;
    for (let var1 = 0; var1 < 256; var1++) {
        if (arg0.field_9804[var1]) {
            arg0.field_9806[arg0.field_9803] = var1 & 255;
            arg0.field_9803++;
        }
    }
};

// 854 obf: h.bgc.e
const method_7453 = (arg0: number[], arg1: number[], arg2: number[], arg3: number[], arg4: number, arg5: number, arg6: number): void => {
    let var1 = 0;
    for (let var2 = arg4; var2 <= arg5; var2++) {
        for (let var3 = 0; var3 < arg6; var3++) {
            if (arg3[var3] == var2) {
                arg2[var1] = var3;
                var1++;
            }
        }
    }
    for (let var2 = 0; var2 < field_9892; var2++) {
        arg1[var2] = 0;
    }
    for (let var2 = 0; var2 < arg6; var2++) {
        arg1[arg3[var2] + 1]++;
    }
    for (let var2 = 1; var2 < field_9892; var2++) {
        arg1[var2] += arg1[var2 - 1];
    }
    for (let var2 = 0; var2 < field_9892; var2++) {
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
