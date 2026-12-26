import { Bz2State } from './Bz2State';

// 831 obf: h.ob.b
let method_7516: (arg0: {
    // 831 obf: h._gxu
    field_9885: number;
    // 831 obf: h._gyh
    field_9894: Uint32Array;
    // 831 obf: h._gxv
    field_9886: number;
    // 831 obf: h._gxq
    field_9882: boolean;
    // 831 obf: h._gxw
    field_9887: number;
    // 831 obf: h._gyl
    field_9897: boolean[];
    // 831 obf: h._gyk
    field_9896: boolean[];
    // 831 obf: h._gyj
    field_9895: number;
    // 831 obf: h._gys
    field_9902: number[];
    // 831 obf: h._gyq
    field_9901: number[];
    // 831 obf: h._eoo
    field_9903: number[][];
    // 831 obf: h._gyu
    field_9904: number[][];
    // 831 obf: h._cjz
    base: number[][];
    // 831 obf: h._gyv
    field_9905: number[][];
    // 831 obf: h._gyw
    field_9906: number[];
    // 831 obf: h._gya
    field_9890: number[];
    // 831 obf: h._gyo
    field_9899: number[];
    // 831 obf: h._gyp
    field_9900: number[];
    // 831 obf: h._gym
    field_9898: number[];
    // 831 obf: h._gxo
    field_9881: number;
    // 831 obf: h._gxm
    field_9880: number;
    // 831 obf: h._gyd
    field_9892: number[];
    // 831 obf: h._gxx
    field_9888: number;
    // 831 obf: h._gyc
    field_9891: number;
    // 831 obf: h._gxy
    field_9889: number;
    // 831 obf: h._gyx
    field_9907: number;
    // 831 obf: h._gxh
    field_9875: Uint8Array | null;
    // 831 obf: h._gxi
    field_9876: number;
    // 831 obf: h._gxj
    field_9877: number;
    // 831 obf: h._gxk
    field_9878: number;
    // 831 obf: h._gxl
    field_9879: number;
    // 831 obf: h._gxs
    field_9884: number;
    // 831 obf: h._gxr
    field_9883: number;
    // 831 obf: h._gxb
    field_9870: Uint8Array | null;
    // 831 obf: h._gxc
    field_9871: number;
    // 831 obf: h._gxd
    field_9872: number;
    // 831 obf: h._gxe
    field_9873: number;
    // 831 obf: h._gxg
    field_9874: number;
}) => void;

// 831 obf: h.ob.z
const field_10050 = 1;
// 831 obf: h.ob.m
const field_10051 = 2;
// 831 obf: h.ob.q
const field_10052 = 10;
// 831 obf: h.ob.s
const field_10053 = 14;
// 831 obf: h.ob.D
const field_10054 = 0;
// 831 obf: h.ob.t
const field_10055 = 4;
// 831 obf: h.ob.i
const field_10056 = 4096;
// 831 obf: h.ob.c
const field_10057 = 16;
// 831 obf: h.ob.A
const field_10058 = 258;
// 831 obf: h.ob.o
const field_10059 = 23;
// 831 obf: h.ob.h
const field_10060 = 0;
// 831 obf: h.ob.e
const field_10061 = 1;
// 831 obf: h.ob.y
const field_10062 = 6;
// 831 obf: h.ob.r
const field_10063 = 50;
// 831 obf: h.ob.d
const field_10064 = 4;
// 831 obf: h.ob.B
const field_10065 = 2 + 9e5 / field_10063;
// 831 obf: h.ob.a
const field_10066 = new Bz2State();
// 831 obf: h.ob.u
// 831 obf: h.ob
export class Bz2Decoder {
    private constructor() {}

    // 831 obf: h.ob.k
    // 831 obf: h.ob._ecr
    static decompress(arg0: ArrayBuffer, arg1: number, arg2: ArrayBuffer, arg3: number, arg4: number): number {
        (field_10066.field_9870 as Uint8Array<ArrayBuffer> | null) = new Uint8Array(arg2);
        field_10066.field_9871 = arg4;
        (field_10066.field_9875 as Uint8Array<ArrayBuffer> | null) = new Uint8Array(arg0);
        field_10066.field_9876 = 0;
        (field_10066.field_9872 as number | null) = arg3;
        (field_10066.field_9877 as number | null) = arg1;
        (field_10066.field_9884 as number | null) = 0;
        (field_10066.field_9883 as number | null) = 0;
        (field_10066.field_9873 as number | null) = 0;
        (field_10066.field_9874 as number | null) = 0;
        (field_10066.field_9878 as number | null) = 0;
        (field_10066.field_9879 as number | null) = 0;
        (field_10066.field_9886 as number | null) = 0;
        (method_7516 as ((arg0: typeof field_10066) => void) & typeof method_7516)(field_10066);
        arg1 -= field_10066.field_9877!;
        field_10066.field_9870 = null;
        field_10066.field_9875 = null;
        return arg1;
    }
}

// 831 obf: h.ob.b
method_7516 = (arg0) => {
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
    arg0.field_9885 = 1;
    if (arg0.field_9894 === null) {
        arg0.field_9894 = new Uint32Array(new ArrayBuffer(arg0.field_9885 * 1e5 * 4));
    }
    let var25 = true;
    while (var25) {
        let var26 = method_7519(arg0);
        if (var26 == 23) {
            return;
        }
        var26 = method_7519(arg0);
        var26 = method_7519(arg0);
        var26 = method_7519(arg0);
        var26 = method_7519(arg0);
        var26 = method_7519(arg0);
        arg0.field_9886++;
        var26 = method_7519(arg0);
        var26 = method_7519(arg0);
        var26 = method_7519(arg0);
        var26 = method_7519(arg0);
        var26 = method_7520(arg0);
        if (var26 != 0) {
            arg0.field_9882 = true;
        } else {
            arg0.field_9882 = false;
        }
        arg0.field_9887 = 0;
        var26 = method_7519(arg0);
        arg0.field_9887 = (arg0.field_9887 << 8) | (var26 & 255);
        var26 = method_7519(arg0);
        arg0.field_9887 = (arg0.field_9887 << 8) | (var26 & 255);
        var26 = method_7519(arg0);
        arg0.field_9887 = (arg0.field_9887 << 8) | (var26 & 255);
        for (var3 = 0; var3 < 16; var3++) {
            var26 = method_7520(arg0);
            if (var26 == 1) {
                arg0.field_9897[var3] = true;
            } else {
                arg0.field_9897[var3] = false;
            }
        }
        for (var3 = 0; var3 < 256; var3++) {
            arg0.field_9896[var3] = false;
        }
        for (var3 = 0; var3 < 16; var3++) {
            if (arg0.field_9897[var3]) {
                for (var4 = 0; var4 < 16; var4++) {
                    var26 = method_7520(arg0);
                    if (var26 == 1) {
                        arg0.field_9896[var3 * 16 + var4] = true;
                    }
                }
            }
        }
        method_7522(arg0);
        var6 = arg0.field_9895 + 2;
        var7 = method_7521(3, arg0);
        var8 = method_7521(15, arg0);
        for (var3 = 0; var3 < var8; var3++) {
            var4 = 0;
            while (true) {
                var26 = method_7520(arg0);
                if (var26 == 0) {
                    break;
                }
                var4++;
            }
            arg0.field_9902[var3] = var4 & 255;
        }
        const var27 = new Uint8Array(new ArrayBuffer(field_10062));

        for (let var28 = 0; var28 < var7; var28++) {
            var27[var28] = var28;
        }
        for (var3 = 0; var3 < var8; var3++) {
            let var29 = arg0.field_9902[var3];
            const var30 = var27[var29];
            while (var29 > 0) {
                var27[var29] = var27[var29 - 1];
                var29--;
            }
            var27[0] = var30;
            arg0.field_9901[var3] = var30;
        }
        for (var5 = 0; var5 < var7; var5++) {
            var16 = method_7521(5, arg0);
            for (var3 = 0; var3 < var6; var3++) {
                while (true) {
                    var26 = method_7520(arg0);
                    if (var26 == 0) {
                        break;
                    }
                    var26 = method_7520(arg0);
                    if (var26 == 0) {
                        var16++;
                    } else {
                        var16--;
                    }
                }
                arg0.field_9903[var5][var3] = var16;
            }
        }
        for (var5 = 0; var5 < var7; var5++) {
            let var1 = 32;
            let var2 = 0;
            for (var3 = 0; var3 < var6; var3++) {
                if (arg0.field_9903[var5][var3] > var2) {
                    var2 = arg0.field_9903[var5][var3];
                }
                if (arg0.field_9903[var5][var3] < var1) {
                    var1 = arg0.field_9903[var5][var3];
                }
            }
            method_7523(arg0.field_9904[var5], arg0.base[var5], arg0.field_9905[var5], arg0.field_9903[var5], var1, var2, var6);
            arg0.field_9906[var5] = var1;
        }
        var9 = arg0.field_9895 + 1;
        var10 = -1;
        var11 = 0;
        for (var3 = 0; var3 <= 255; var3++) {
            arg0.field_9890[var3] = 0;
        }
        let var31 = field_10056 - 1;
        for (let var32 = 256 / field_10057 - 1; var32 >= 0; var32--) {
            for (let var33 = field_10057 - 1; var33 >= 0; var33--) {
                arg0.field_9899[var31] = (var32 * field_10057 + var33) & 255;
                var31--;
            }
            arg0.field_9900[var32] = var31 + 1;
        }
        var13 = 0;
        if (var11 == 0) {
            var10++;
            var11 = field_10063;
            var20 = arg0.field_9901[var10];
            var21 = arg0.field_9906[var20];
            var22 = arg0.field_9904[var20];
            var24 = arg0.field_9905[var20];
            var23 = arg0.base[var20];
        }
        var11--;
        var17 = var21;
        var18 = method_7521(var17, arg0);
        while (true) {
            if (var18 <= var22![var17]) {
                break;
            }
            var17++;
            var19 = method_7520(arg0);
            var18 = (var18 << 1) | var19;
        }
        var12 = var24![var18 - var23![var17]];
        while (true) {
            if (var12 == var9) {
                break;
            }
            if (var12 == field_10060 || var12 == field_10061) {
                var14 = -1;
                var15 = 1;
                do {
                    if (var12 == field_10060) {
                        var14 = var14 + 1 * var15;
                    } else if (var12 == field_10061) {
                        var14 = var14 + 2 * var15;
                    }

                    var15 = var15 * 2;
                    if (var11 == 0) {
                        var10++;
                        var11 = field_10063;
                        var20 = arg0.field_9901[var10];
                        var21 = arg0.field_9906[var20];
                        var22 = arg0.field_9904[var20];
                        var24 = arg0.field_9905[var20];
                        var23 = arg0.base[var20];
                    }
                    var11--;
                    var17 = var21;
                    var18 = method_7521(var17, arg0);
                    while (true) {
                        if (var18 <= var22![var17]) {
                            break;
                        }
                        var17++;
                        var19 = method_7520(arg0);
                        var18 = (var18 << 1) | var19;
                    }
                    var12 = var24![var18 - var23![var17]];
                } while (var12 == field_10060 || var12 == field_10061);
                var14++;
                var26 = arg0.field_9898[arg0.field_9899[arg0.field_9900[0]] & 255];
                arg0.field_9890[var26 & 255] += var14;
                while (var14 > 0) {
                    arg0.field_9894[var13] = var26 & 255;
                    var13++;
                    var14--;
                }
                continue;
            } else {
                let var34 = var12 - 1;
                if (var34 < field_10057) {
                    const var35 = arg0.field_9900[0];
                    var26 = arg0.field_9899[var35 + var34];
                    while (var34 > 3) {
                        const var36 = var35 + var34;
                        arg0.field_9899[var36] = arg0.field_9899[var36 - 1];
                        arg0.field_9899[var36 - 1] = arg0.field_9899[var36 - 2];
                        arg0.field_9899[var36 - 2] = arg0.field_9899[var36 - 3];
                        arg0.field_9899[var36 - 3] = arg0.field_9899[var36 - 4];
                        var34 -= 4;
                    }
                    while (var34 > 0) {
                        arg0.field_9899[var35 + var34] = arg0.field_9899[var35 + var34 - 1];
                        var34--;
                    }
                    arg0.field_9899[var35] = var26;
                } else {
                    let var37 = Math.floor(var34 / field_10057);
                    const var38 = var34 % field_10057;
                    let var39 = arg0.field_9900[var37] + var38;
                    var26 = arg0.field_9899[var39];
                    while (var39 > arg0.field_9900[var37]) {
                        arg0.field_9899[var39] = arg0.field_9899[var39 - 1];
                        var39--;
                    }
                    arg0.field_9900[var37]++;
                    while (var37 > 0) {
                        arg0.field_9900[var37]--;
                        arg0.field_9899[arg0.field_9900[var37]] = arg0.field_9899[arg0.field_9900[var37 - 1] + field_10057 - 1];
                        var37--;
                    }
                    arg0.field_9900[0]--;
                    arg0.field_9899[arg0.field_9900[0]] = var26;
                    if (arg0.field_9900[0] == 0) {
                        var31 = field_10056 - 1;
                        for (let var40 = 256 / field_10057 - 1; var40 >= 0; var40--) {
                            for (let var41 = field_10057 - 1; var41 >= 0; var41--) {
                                arg0.field_9899[var31] = arg0.field_9899[arg0.field_9900[var40] + var41];
                                var31--;
                            }
                            arg0.field_9900[var40] = var31 + 1;
                        }
                    }
                }
                arg0.field_9890[arg0.field_9898[var26 & 255] & 255]++;
                arg0.field_9894[var13] = arg0.field_9898[var26 & 255] & 255;
                var13++;
                if (var11 == 0) {
                    var10++;
                    var11 = field_10063;
                    var20 = arg0.field_9901[var10];
                    var21 = arg0.field_9906[var20];
                    var22 = arg0.field_9904[var20];
                    var24 = arg0.field_9905[var20];
                    var23 = arg0.base[var20];
                }
                var11--;
                var17 = var21;
                var18 = method_7521(var17, arg0);
                while (true) {
                    if (var18 <= var22![var17]) {
                        break;
                    }
                    var17++;
                    var19 = method_7520(arg0);
                    var18 = (var18 << 1) | var19;
                }
                var12 = var24![var18 - var23![var17]];
                continue;
            }
        }
        arg0.field_9881 = 0;
        arg0.field_9880 = 0;
        arg0.field_9892[0] = 0;
        for (var3 = 1; var3 <= 256; var3++) {
            arg0.field_9892[var3] = arg0.field_9890[var3 - 1];
        }
        for (var3 = 1; var3 <= 256; var3++) {
            arg0.field_9892[var3] += arg0.field_9892[var3 - 1];
        }
        for (var3 = 0; var3 < var13; var3++) {
            var26 = arg0.field_9894[var3] & 255;
            arg0.field_9894[arg0.field_9892[var26 & 255]] |= var3 << 8;
            arg0.field_9892[var26 & 255]++;
        }
        arg0.field_9888 = arg0.field_9894[arg0.field_9887] >> 8;
        arg0.field_9891 = 0;
        arg0.field_9888 = arg0.field_9894[arg0.field_9888];
        arg0.field_9889 = arg0.field_9888 & 255;
        arg0.field_9888 >>= 8;
        arg0.field_9891++;
        arg0.field_9907 = var13;
        method_7518(arg0);
        if (arg0.field_9891 == arg0.field_9907 + 1 && arg0.field_9881 == 0) {
            var25 = true;
        } else {
            var25 = false;
        }
    }
    return;
};

// 831 obf: h.ob.x
const method_7518 = (arg0: {
    // 831 obf: h._gxm
    field_9880: number;
    // 831 obf: h._gxo
    field_9881: number;
    // 831 obf: h._gyc
    field_9891: number;
    // 831 obf: h._gxy
    field_9889: number;
    // 831 obf: h._gyh
    field_9894: Uint32Array;
    // 831 obf: h._gxx
    field_9888: number;
    // 831 obf: h._gxh
    field_9875: Uint8Array | null;
    // 831 obf: h._gxi
    field_9876: number;
    // 831 obf: h._gxj
    field_9877: number;
    // 831 obf: h._gyx
    field_9907: number;
    // 831 obf: h._gxk
    field_9878: number;
    // 831 obf: h._gxl
    field_9879: number;
}): void => {
    let var1: number;
    let var2 = arg0.field_9880;
    let var3 = arg0.field_9881;
    let var4 = arg0.field_9891;
    let var5 = arg0.field_9889;
    const var6 = arg0.field_9894;
    let var7 = arg0.field_9888;
    const var8 = arg0.field_9875;
    let var9 = arg0.field_9876;
    let var10 = arg0.field_9877;
    const var11 = var10;
    const var12 = arg0.field_9907 + 1;

    _pyh: while (true) {
        if (var3 > 0) {
            while (true) {
                if (var10 == 0) {
                    break _pyh;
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
                break _pyh;
            }
            var8![var9] = var2;
            var9++;
            var10--;
        }
        while (true) {
            if (var4 == var12) {
                var3 = 0;
                break _pyh;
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
                    break _pyh;
                }
                var8![var9] = var2;
                var9++;
                var10--;
                continue;
            }
            if (var4 == var12) {
                if (var10 == 0) {
                    var3 = 1;
                    break _pyh;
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
    const var13 = arg0.field_9878;
    arg0.field_9878 += var11 - var10;
    if (arg0.field_9878 < var13) {
        arg0.field_9879++;
    }
    arg0.field_9880 = var2;
    arg0.field_9881 = var3;
    arg0.field_9891 = var4;
    arg0.field_9889 = var5;
    arg0.field_9894 = var6;
    arg0.field_9888 = var7;
    arg0.field_9875 = var8;
    arg0.field_9876 = var9;
    arg0.field_9877 = var10;
};

// 831 obf: h.ob.C
const method_7519 = (arg0: {
    // 831 obf: h._gxs
    field_9884: number;
    // 831 obf: h._gxr
    field_9883: number;
    // 831 obf: h._gxb
    field_9870: Uint8Array | null;
    // 831 obf: h._gxc
    field_9871: number;
    // 831 obf: h._gxd
    field_9872: number;
    // 831 obf: h._gxe
    field_9873: number;
    // 831 obf: h._gxg
    field_9874: number;
}): number => method_7521(8, arg0);

// 831 obf: h.ob.v
const method_7520 = (arg0: {
    // 831 obf: h._gxs
    field_9884: number;
    // 831 obf: h._gxr
    field_9883: number;
    // 831 obf: h._gxb
    field_9870: Uint8Array | null;
    // 831 obf: h._gxc
    field_9871: number;
    // 831 obf: h._gxd
    field_9872: number;
    // 831 obf: h._gxe
    field_9873: number;
    // 831 obf: h._gxg
    field_9874: number;
}): number => method_7521(1, arg0);

// 831 obf: h.ob.n
const method_7521 = (
    arg0: number,
    arg1: {
        // 831 obf: h._gxs
        field_9884: number;
        // 831 obf: h._gxr
        field_9883: number;
        // 831 obf: h._gxb
        field_9870: Uint8Array | null;
        // 831 obf: h._gxc
        field_9871: number;
        // 831 obf: h._gxd
        field_9872: number;
        // 831 obf: h._gxe
        field_9873: number;
        // 831 obf: h._gxg
        field_9874: number;
    }
) => {
    while (true) {
        if (arg1.field_9884 >= arg0) {
            const var1 = (arg1.field_9883 >> (arg1.field_9884 - arg0)) & ((1 << arg0) - 1);
            arg1.field_9884 -= arg0;
            return var1;
        }
        arg1.field_9883 = (arg1.field_9883 << 8) | (arg1.field_9870![arg1.field_9871] & 255);
        arg1.field_9884 += 8;
        arg1.field_9871++;
        arg1.field_9872--;
        arg1.field_9873++;
        if (arg1.field_9873 == 0) {
            arg1.field_9874++;
        }
    }
};

// 831 obf: h.ob.j
const method_7522 = (arg0: {
    // 831 obf: h._gyj
    field_9895: number;
    // 831 obf: h._gyk
    field_9896: boolean[];
    // 831 obf: h._gym
    field_9898: number[];
}): void => {
    arg0.field_9895 = 0;
    for (let var1 = 0; var1 < 256; var1++) {
        if (arg0.field_9896[var1]) {
            arg0.field_9898[arg0.field_9895] = var1 & 255;
            arg0.field_9895++;
        }
    }
};

// 831 obf: h.ob.g
const method_7523 = (arg0: number[], arg1: number[], arg2: number[], arg3: number[], arg4: number, arg5: number, arg6: number): void => {
    let var1 = 0;
    for (let var2 = arg4; var2 <= arg5; var2++) {
        for (let var3 = 0; var3 < arg6; var3++) {
            if (arg3[var3] == var2) {
                arg2[var1] = var3;
                var1++;
            }
        }
    }
    for (let var2 = 0; var2 < field_10059; var2++) {
        arg1[var2] = 0;
    }
    for (let var2 = 0; var2 < arg6; var2++) {
        arg1[arg3[var2] + 1]++;
    }
    for (let var2 = 1; var2 < field_10059; var2++) {
        arg1[var2] += arg1[var2 - 1];
    }
    for (let var2 = 0; var2 < field_10059; var2++) {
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
