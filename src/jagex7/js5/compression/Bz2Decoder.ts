import { Bz2State } from './Bz2State';

// 858 obf: bootstrap.zx.b
let method_3318: (arg0: {
    // 858 obf: bootstrap._gut
    field_993: number;
    // 858 obf: bootstrap._gvi
    field_1002: Uint32Array;
    // 858 obf: bootstrap._guv
    field_994: number;
    // 858 obf: bootstrap._guo
    field_990: boolean;
    // 858 obf: bootstrap._gux
    field_995: number;
    // 858 obf: bootstrap._gvn
    field_1004: boolean[];
    // 858 obf: bootstrap._gvl
    method_993: boolean[];
    // 858 obf: bootstrap._gvk
    field_1003: number;
    // 858 obf: bootstrap._gvv
    field_1009: number[];
    // 858 obf: bootstrap._gvt
    field_1008: number[];
    // 858 obf: bootstrap._elk
    field_1010: number[][];
    // 858 obf: bootstrap._gvx
    field_1011: number[][];
    // 858 obf: bootstrap._ckh
    base: number[][];
    // 858 obf: bootstrap._gvz
    field_1012: number[][];
    // 858 obf: bootstrap._gwa
    field_1013: number[];
    // 858 obf: bootstrap._gvd
    field_998: number[];
    // 858 obf: bootstrap._gvq
    field_1006: number[];
    // 858 obf: bootstrap._gvs
    field_1007: number[];
    // 858 obf: bootstrap._gvo
    field_1005: number[];
    // 858 obf: bootstrap._gun
    field_989: number;
    // 858 obf: bootstrap._gum
    field_988: number;
    // 858 obf: bootstrap._gvf
    field_1000: number[];
    // 858 obf: bootstrap._guz
    field_996: number;
    // 858 obf: bootstrap._gve
    field_999: number;
    // 858 obf: bootstrap._gvb
    field_997: number;
    // 858 obf: bootstrap._gwc
    field_1014: number;
    // 858 obf: bootstrap._gug
    field_983: Uint8Array | null;
    // 858 obf: bootstrap._guh
    field_984: number;
    // 858 obf: bootstrap._gui
    field_985: number;
    // 858 obf: bootstrap._guk
    field_986: number;
    // 858 obf: bootstrap._gul
    field_987: number;
    // 858 obf: bootstrap._gus
    field_992: number;
    // 858 obf: bootstrap._guq
    field_991: number;
    // 858 obf: bootstrap._gtz
    field_978: Uint8Array | null;
    // 858 obf: bootstrap._gub
    field_979: number;
    // 858 obf: bootstrap._guc
    field_980: number;
    // 858 obf: bootstrap._gue
    field_981: number;
    // 858 obf: bootstrap._guf
    field_982: number;
}) => void;

// 858 obf: bootstrap.zx.y
const field_3402 = 1;
// 858 obf: bootstrap.zx.j
const field_3403 = 2;
// 858 obf: bootstrap.zx.n
const field_3404 = 10;
// 858 obf: bootstrap.zx.q
const field_3405 = 14;
// 858 obf: bootstrap.zx.D
const field_3406 = 0;
// 858 obf: bootstrap.zx.r
const field_3407 = 4;
// 858 obf: bootstrap.zx.h
const field_3408 = 4096;
// 858 obf: bootstrap.zx.x
const field_3409 = 16;
// 858 obf: bootstrap.zx.z
const field_3410 = 258;
// 858 obf: bootstrap.zx.m
const field_3411 = 23;
// 858 obf: bootstrap.zx.g
const field_3412 = 0;
// 858 obf: bootstrap.zx.d
const field_3413 = 1;
// 858 obf: bootstrap.zx.v
const field_3414 = 6;
// 858 obf: bootstrap.zx.o
const field_3415 = 50;
// 858 obf: bootstrap.zx.c
const field_3416 = 4;
// 858 obf: bootstrap.zx.A
const field_3417 = 2 + 9e5 / field_3415;
// 858 obf: bootstrap.zx.a
const field_3418 = new Bz2State();
// 858 obf: bootstrap.zx.s
// 858 obf: bootstrap.zx
export class Bz2Decoder {
    private constructor() {}

    // 858 obf: bootstrap.zx.C
    // 858 obf: bootstrap.zx._eaa
    static decompress(arg0: ArrayBuffer, arg1: number, arg2: ArrayBuffer, arg3: number, arg4: number): number {
        (field_3418.field_978 as Uint8Array<ArrayBuffer> | null) = new Uint8Array(arg2);
        field_3418.field_979 = arg4;
        (field_3418.field_983 as Uint8Array<ArrayBuffer> | null) = new Uint8Array(arg0);
        field_3418.field_984 = 0;
        (field_3418.field_980 as number | null) = arg3;
        (field_3418.field_985 as number | null) = arg1;
        (field_3418.field_992 as number | null) = 0;
        (field_3418.field_991 as number | null) = 0;
        (field_3418.field_981 as number | null) = 0;
        (field_3418.field_982 as number | null) = 0;
        (field_3418.field_986 as number | null) = 0;
        (field_3418.field_987 as number | null) = 0;
        (field_3418.field_994 as number | null) = 0;
        (method_3318 as ((arg0: typeof field_3418) => void) & typeof method_3318)(field_3418);
        arg1 -= field_3418.field_985!;
        field_3418.field_978 = null;
        field_3418.field_983 = null;
        return arg1;
    }
}

// 858 obf: bootstrap.zx.b
method_3318 = (arg0) => {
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
    arg0.field_993 = 1;
    if (arg0.field_1002 === null) {
        arg0.field_1002 = new Uint32Array(new ArrayBuffer(arg0.field_993 * 1e5 * 4));
    }
    let var25 = true;
    while (var25) {
        let var26 = method_3321(arg0);
        if (var26 == 23) {
            return;
        }
        var26 = method_3321(arg0);
        var26 = method_3321(arg0);
        var26 = method_3321(arg0);
        var26 = method_3321(arg0);
        var26 = method_3321(arg0);
        arg0.field_994++;
        var26 = method_3321(arg0);
        var26 = method_3321(arg0);
        var26 = method_3321(arg0);
        var26 = method_3321(arg0);
        var26 = method_3322(arg0);
        if (var26 != 0) {
            arg0.field_990 = true;
        } else {
            arg0.field_990 = false;
        }
        arg0.field_995 = 0;
        var26 = method_3321(arg0);
        arg0.field_995 = (arg0.field_995 << 8) | (var26 & 255);
        var26 = method_3321(arg0);
        arg0.field_995 = (arg0.field_995 << 8) | (var26 & 255);
        var26 = method_3321(arg0);
        arg0.field_995 = (arg0.field_995 << 8) | (var26 & 255);
        for (var3 = 0; var3 < 16; var3++) {
            var26 = method_3322(arg0);
            if (var26 == 1) {
                arg0.field_1004[var3] = true;
            } else {
                arg0.field_1004[var3] = false;
            }
        }
        for (var3 = 0; var3 < 256; var3++) {
            arg0.method_993[var3] = false;
        }
        for (var3 = 0; var3 < 16; var3++) {
            if (arg0.field_1004[var3]) {
                for (var4 = 0; var4 < 16; var4++) {
                    var26 = method_3322(arg0);
                    if (var26 == 1) {
                        arg0.method_993[var3 * 16 + var4] = true;
                    }
                }
            }
        }
        method_3324(arg0);
        var6 = arg0.field_1003 + 2;
        var7 = method_3323(3, arg0);
        var8 = method_3323(15, arg0);
        for (var3 = 0; var3 < var8; var3++) {
            var4 = 0;
            while (true) {
                var26 = method_3322(arg0);
                if (var26 == 0) {
                    break;
                }
                var4++;
            }
            arg0.field_1009[var3] = var4 & 255;
        }
        const var27 = new Uint8Array(new ArrayBuffer(field_3414));

        for (let var28 = 0; var28 < var7; var28++) {
            var27[var28] = var28;
        }
        for (var3 = 0; var3 < var8; var3++) {
            let var29 = arg0.field_1009[var3];
            const var30 = var27[var29];
            while (var29 > 0) {
                var27[var29] = var27[var29 - 1];
                var29--;
            }
            var27[0] = var30;
            arg0.field_1008[var3] = var30;
        }
        for (var5 = 0; var5 < var7; var5++) {
            var16 = method_3323(5, arg0);
            for (var3 = 0; var3 < var6; var3++) {
                while (true) {
                    var26 = method_3322(arg0);
                    if (var26 == 0) {
                        break;
                    }
                    var26 = method_3322(arg0);
                    if (var26 == 0) {
                        var16++;
                    } else {
                        var16--;
                    }
                }
                arg0.field_1010[var5][var3] = var16;
            }
        }
        for (var5 = 0; var5 < var7; var5++) {
            let var1 = 32;
            let var2 = 0;
            for (var3 = 0; var3 < var6; var3++) {
                if (arg0.field_1010[var5][var3] > var2) {
                    var2 = arg0.field_1010[var5][var3];
                }
                if (arg0.field_1010[var5][var3] < var1) {
                    var1 = arg0.field_1010[var5][var3];
                }
            }
            method_3325(arg0.field_1011[var5], arg0.base[var5], arg0.field_1012[var5], arg0.field_1010[var5], var1, var2, var6);
            arg0.field_1013[var5] = var1;
        }
        var9 = arg0.field_1003 + 1;
        var10 = -1;
        var11 = 0;
        for (var3 = 0; var3 <= 255; var3++) {
            arg0.field_998[var3] = 0;
        }
        let var31 = field_3408 - 1;
        for (let var32 = 256 / field_3409 - 1; var32 >= 0; var32--) {
            for (let var33 = field_3409 - 1; var33 >= 0; var33--) {
                arg0.field_1006[var31] = (var32 * field_3409 + var33) & 255;
                var31--;
            }
            arg0.field_1007[var32] = var31 + 1;
        }
        var13 = 0;
        if (var11 == 0) {
            var10++;
            var11 = field_3415;
            var20 = arg0.field_1008[var10];
            var21 = arg0.field_1013[var20];
            var22 = arg0.field_1011[var20];
            var24 = arg0.field_1012[var20];
            var23 = arg0.base[var20];
        }
        var11--;
        var17 = var21;
        var18 = method_3323(var17, arg0);
        while (true) {
            if (var18 <= var22![var17]) {
                break;
            }
            var17++;
            var19 = method_3322(arg0);
            var18 = (var18 << 1) | var19;
        }
        var12 = var24![var18 - var23![var17]];
        while (true) {
            if (var12 == var9) {
                break;
            }
            if (var12 == field_3412 || var12 == field_3413) {
                var14 = -1;
                var15 = 1;
                do {
                    if (var12 == field_3412) {
                        var14 = var14 + 1 * var15;
                    } else if (var12 == field_3413) {
                        var14 = var14 + 2 * var15;
                    }

                    var15 = var15 * 2;
                    if (var11 == 0) {
                        var10++;
                        var11 = field_3415;
                        var20 = arg0.field_1008[var10];
                        var21 = arg0.field_1013[var20];
                        var22 = arg0.field_1011[var20];
                        var24 = arg0.field_1012[var20];
                        var23 = arg0.base[var20];
                    }
                    var11--;
                    var17 = var21;
                    var18 = method_3323(var17, arg0);
                    while (true) {
                        if (var18 <= var22![var17]) {
                            break;
                        }
                        var17++;
                        var19 = method_3322(arg0);
                        var18 = (var18 << 1) | var19;
                    }
                    var12 = var24![var18 - var23![var17]];
                } while (var12 == field_3412 || var12 == field_3413);
                var14++;
                var26 = arg0.field_1005[arg0.field_1006[arg0.field_1007[0]] & 255];
                arg0.field_998[var26 & 255] += var14;
                while (var14 > 0) {
                    arg0.field_1002[var13] = var26 & 255;
                    var13++;
                    var14--;
                }
                continue;
            } else {
                let var34 = var12 - 1;
                if (var34 < field_3409) {
                    const var35 = arg0.field_1007[0];
                    var26 = arg0.field_1006[var35 + var34];
                    while (var34 > 3) {
                        const var36 = var35 + var34;
                        arg0.field_1006[var36] = arg0.field_1006[var36 - 1];
                        arg0.field_1006[var36 - 1] = arg0.field_1006[var36 - 2];
                        arg0.field_1006[var36 - 2] = arg0.field_1006[var36 - 3];
                        arg0.field_1006[var36 - 3] = arg0.field_1006[var36 - 4];
                        var34 -= 4;
                    }
                    while (var34 > 0) {
                        arg0.field_1006[var35 + var34] = arg0.field_1006[var35 + var34 - 1];
                        var34--;
                    }
                    arg0.field_1006[var35] = var26;
                } else {
                    let var37 = Math.floor(var34 / field_3409);
                    const var38 = var34 % field_3409;
                    let var39 = arg0.field_1007[var37] + var38;
                    var26 = arg0.field_1006[var39];
                    while (var39 > arg0.field_1007[var37]) {
                        arg0.field_1006[var39] = arg0.field_1006[var39 - 1];
                        var39--;
                    }
                    arg0.field_1007[var37]++;
                    while (var37 > 0) {
                        arg0.field_1007[var37]--;
                        arg0.field_1006[arg0.field_1007[var37]] = arg0.field_1006[arg0.field_1007[var37 - 1] + field_3409 - 1];
                        var37--;
                    }
                    arg0.field_1007[0]--;
                    arg0.field_1006[arg0.field_1007[0]] = var26;
                    if (arg0.field_1007[0] == 0) {
                        var31 = field_3408 - 1;
                        for (let var40 = 256 / field_3409 - 1; var40 >= 0; var40--) {
                            for (let var41 = field_3409 - 1; var41 >= 0; var41--) {
                                arg0.field_1006[var31] = arg0.field_1006[arg0.field_1007[var40] + var41];
                                var31--;
                            }
                            arg0.field_1007[var40] = var31 + 1;
                        }
                    }
                }
                arg0.field_998[arg0.field_1005[var26 & 255] & 255]++;
                arg0.field_1002[var13] = arg0.field_1005[var26 & 255] & 255;
                var13++;
                if (var11 == 0) {
                    var10++;
                    var11 = field_3415;
                    var20 = arg0.field_1008[var10];
                    var21 = arg0.field_1013[var20];
                    var22 = arg0.field_1011[var20];
                    var24 = arg0.field_1012[var20];
                    var23 = arg0.base[var20];
                }
                var11--;
                var17 = var21;
                var18 = method_3323(var17, arg0);
                while (true) {
                    if (var18 <= var22![var17]) {
                        break;
                    }
                    var17++;
                    var19 = method_3322(arg0);
                    var18 = (var18 << 1) | var19;
                }
                var12 = var24![var18 - var23![var17]];
                continue;
            }
        }
        arg0.field_989 = 0;
        arg0.field_988 = 0;
        arg0.field_1000[0] = 0;
        for (var3 = 1; var3 <= 256; var3++) {
            arg0.field_1000[var3] = arg0.field_998[var3 - 1];
        }
        for (var3 = 1; var3 <= 256; var3++) {
            arg0.field_1000[var3] += arg0.field_1000[var3 - 1];
        }
        for (var3 = 0; var3 < var13; var3++) {
            var26 = arg0.field_1002[var3] & 255;
            arg0.field_1002[arg0.field_1000[var26 & 255]] |= var3 << 8;
            arg0.field_1000[var26 & 255]++;
        }
        arg0.field_996 = arg0.field_1002[arg0.field_995] >> 8;
        arg0.field_999 = 0;
        arg0.field_996 = arg0.field_1002[arg0.field_996];
        arg0.field_997 = arg0.field_996 & 255;
        arg0.field_996 >>= 8;
        arg0.field_999++;
        arg0.field_1014 = var13;
        method_3320(arg0);
        if (arg0.field_999 == arg0.field_1014 + 1 && arg0.field_989 == 0) {
            var25 = true;
        } else {
            var25 = false;
        }
    }
    return;
};

// 858 obf: bootstrap.zx.u
const method_3320 = (arg0: {
    // 858 obf: bootstrap._gum
    field_988: number;
    // 858 obf: bootstrap._gun
    field_989: number;
    // 858 obf: bootstrap._gve
    field_999: number;
    // 858 obf: bootstrap._gvb
    field_997: number;
    // 858 obf: bootstrap._gvi
    field_1002: Uint32Array;
    // 858 obf: bootstrap._guz
    field_996: number;
    // 858 obf: bootstrap._gug
    field_983: Uint8Array | null;
    // 858 obf: bootstrap._guh
    field_984: number;
    // 858 obf: bootstrap._gui
    field_985: number;
    // 858 obf: bootstrap._gwc
    field_1014: number;
    // 858 obf: bootstrap._guk
    field_986: number;
    // 858 obf: bootstrap._gul
    field_987: number;
}): void => {
    let var1: number;
    let var2 = arg0.field_988;
    let var3 = arg0.field_989;
    let var4 = arg0.field_999;
    let var5 = arg0.field_997;
    const var6 = arg0.field_1002;
    let var7 = arg0.field_996;
    const var8 = arg0.field_983;
    let var9 = arg0.field_984;
    let var10 = arg0.field_985;
    const var11 = var10;
    const var12 = arg0.field_1014 + 1;

    _pyy: while (true) {
        if (var3 > 0) {
            while (true) {
                if (var10 == 0) {
                    break _pyy;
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
                break _pyy;
            }
            var8![var9] = var2;
            var9++;
            var10--;
        }
        while (true) {
            if (var4 == var12) {
                var3 = 0;
                break _pyy;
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
                    break _pyy;
                }
                var8![var9] = var2;
                var9++;
                var10--;
                continue;
            }
            if (var4 == var12) {
                if (var10 == 0) {
                    var3 = 1;
                    break _pyy;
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
    const var13 = arg0.field_986;
    arg0.field_986 += var11 - var10;
    if (arg0.field_986 < var13) {
        arg0.field_987++;
    }
    arg0.field_988 = var2;
    arg0.field_989 = var3;
    arg0.field_999 = var4;
    arg0.field_997 = var5;
    arg0.field_1002 = var6;
    arg0.field_996 = var7;
    arg0.field_983 = var8;
    arg0.field_984 = var9;
    arg0.field_985 = var10;
};

// 858 obf: bootstrap.zx.B
const method_3321 = (arg0: {
    // 858 obf: bootstrap._gus
    field_992: number;
    // 858 obf: bootstrap._guq
    field_991: number;
    // 858 obf: bootstrap._gtz
    field_978: Uint8Array | null;
    // 858 obf: bootstrap._gub
    field_979: number;
    // 858 obf: bootstrap._guc
    field_980: number;
    // 858 obf: bootstrap._gue
    field_981: number;
    // 858 obf: bootstrap._guf
    field_982: number;
}): number => method_3323(8, arg0);

// 858 obf: bootstrap.zx.t
const method_3322 = (arg0: {
    // 858 obf: bootstrap._gus
    field_992: number;
    // 858 obf: bootstrap._guq
    field_991: number;
    // 858 obf: bootstrap._gtz
    field_978: Uint8Array | null;
    // 858 obf: bootstrap._gub
    field_979: number;
    // 858 obf: bootstrap._guc
    field_980: number;
    // 858 obf: bootstrap._gue
    field_981: number;
    // 858 obf: bootstrap._guf
    field_982: number;
}): number => method_3323(1, arg0);

// 858 obf: bootstrap.zx.k
const method_3323 = (
    arg0: number,
    arg1: {
        // 858 obf: bootstrap._gus
        field_992: number;
        // 858 obf: bootstrap._guq
        field_991: number;
        // 858 obf: bootstrap._gtz
        field_978: Uint8Array | null;
        // 858 obf: bootstrap._gub
        field_979: number;
        // 858 obf: bootstrap._guc
        field_980: number;
        // 858 obf: bootstrap._gue
        field_981: number;
        // 858 obf: bootstrap._guf
        field_982: number;
    }
) => {
    while (true) {
        if (arg1.field_992 >= arg0) {
            const var1 = (arg1.field_991 >> (arg1.field_992 - arg0)) & ((1 << arg0) - 1);
            arg1.field_992 -= arg0;
            return var1;
        }
        arg1.field_991 = (arg1.field_991 << 8) | (arg1.field_978![arg1.field_979] & 255);
        arg1.field_992 += 8;
        arg1.field_979++;
        arg1.field_980--;
        arg1.field_981++;
        if (arg1.field_981 == 0) {
            arg1.field_982++;
        }
    }
};

// 858 obf: bootstrap.zx.i
const method_3324 = (arg0: {
    // 858 obf: bootstrap._gvk
    field_1003: number;
    // 858 obf: bootstrap._gvl
    method_993: boolean[];
    // 858 obf: bootstrap._gvo
    field_1005: number[];
}): void => {
    arg0.field_1003 = 0;
    for (let var1 = 0; var1 < 256; var1++) {
        if (arg0.method_993[var1]) {
            arg0.field_1005[arg0.field_1003] = var1 & 255;
            arg0.field_1003++;
        }
    }
};

// 858 obf: bootstrap.zx.e
const method_3325 = (arg0: number[], arg1: number[], arg2: number[], arg3: number[], arg4: number, arg5: number, arg6: number): void => {
    let var1 = 0;
    for (let var2 = arg4; var2 <= arg5; var2++) {
        for (let var3 = 0; var3 < arg6; var3++) {
            if (arg3[var3] == var2) {
                arg2[var1] = var3;
                var1++;
            }
        }
    }
    for (let var2 = 0; var2 < field_3411; var2++) {
        arg1[var2] = 0;
    }
    for (let var2 = 0; var2 < arg6; var2++) {
        arg1[arg3[var2] + 1]++;
    }
    for (let var2 = 1; var2 < field_3411; var2++) {
        arg1[var2] += arg1[var2 - 1];
    }
    for (let var2 = 0; var2 < field_3411; var2++) {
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
