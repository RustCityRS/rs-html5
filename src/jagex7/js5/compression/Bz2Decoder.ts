import { Bz2State } from './Bz2State';

// 822 obf: bootstrap.bet.c
let method_4481: (arg0: {
    // 822 obf: bootstrap._gvy
    field_1223: number;
    // 822 obf: bootstrap._gwn
    field_1232: Uint32Array;
    // 822 obf: bootstrap._gwa
    field_1224: number;
    // 822 obf: bootstrap._gvv
    field_1220: boolean;
    // 822 obf: bootstrap._gwb
    field_1225: number;
    // 822 obf: bootstrap._gwq
    field_1234: boolean[];
    // 822 obf: bootstrap._gwp
    method_1202: boolean[];
    // 822 obf: bootstrap._gwo
    field_1233: number;
    // 822 obf: bootstrap._gwv
    field_1239: number[];
    // 822 obf: bootstrap._gwu
    field_1238: number[];
    // 822 obf: bootstrap._eod
    field_1240: number[][];
    // 822 obf: bootstrap._gww
    field_1241: number[][];
    // 822 obf: bootstrap._cjb
    base: number[][];
    // 822 obf: bootstrap._gwx
    field_1242: number[][];
    // 822 obf: bootstrap._gwz
    field_1243: number[];
    // 822 obf: bootstrap._gwg
    field_1228: number[];
    // 822 obf: bootstrap._gws
    field_1236: number[];
    // 822 obf: bootstrap._gwt
    field_1237: number[];
    // 822 obf: bootstrap._gwr
    field_1235: number[];
    // 822 obf: bootstrap._gvu
    field_1219: number;
    // 822 obf: bootstrap._gvs
    field_1218: number;
    // 822 obf: bootstrap._gwj
    field_1230: number[];
    // 822 obf: bootstrap._gwd
    field_1226: number;
    // 822 obf: bootstrap._gwh
    field_1229: number;
    // 822 obf: bootstrap._gwf
    field_1227: number;
    // 822 obf: bootstrap._gxa
    field_1244: number;
    // 822 obf: bootstrap._gvk
    field_1213: Uint8Array | null;
    // 822 obf: bootstrap._gvm
    field_1214: number;
    // 822 obf: bootstrap._gvo
    field_1215: number;
    // 822 obf: bootstrap._gvq
    field_1216: number;
    // 822 obf: bootstrap._gvr
    field_1217: number;
    // 822 obf: bootstrap._gvx
    field_1222: number;
    // 822 obf: bootstrap._gvw
    field_1221: number;
    // 822 obf: bootstrap._gve
    field_1208: Uint8Array | null;
    // 822 obf: bootstrap._gvf
    field_1209: number;
    // 822 obf: bootstrap._gvg
    field_1210: number;
    // 822 obf: bootstrap._gvh
    field_1211: number;
    // 822 obf: bootstrap._gvi
    field_1212: number;
}) => void;

// 822 obf: bootstrap.bet.z
const field_5028 = 1;
// 822 obf: bootstrap.bet.k
const field_5029 = 2;
// 822 obf: bootstrap.bet.q
const field_5030 = 10;
// 822 obf: bootstrap.bet.s
const field_5031 = 14;
// 822 obf: bootstrap.bet.D
const field_5032 = 0;
// 822 obf: bootstrap.bet.t
const field_5033 = 4;
// 822 obf: bootstrap.bet.i
const field_5034 = 4096;
// 822 obf: bootstrap.bet.b
const field_5035 = 16;
// 822 obf: bootstrap.bet.A
const field_5036 = 258;
// 822 obf: bootstrap.bet.o
const field_5037 = 23;
// 822 obf: bootstrap.bet.h
const field_5038 = 0;
// 822 obf: bootstrap.bet.e
const field_5039 = 1;
// 822 obf: bootstrap.bet.y
const field_5040 = 6;
// 822 obf: bootstrap.bet.r
const field_5041 = 50;
// 822 obf: bootstrap.bet.d
const field_5042 = 4;
// 822 obf: bootstrap.bet.B
const field_5043 = 2 + 9e5 / field_5041;
// 822 obf: bootstrap.bet.a
const field_5044 = new Bz2State();
// 822 obf: bootstrap.bet.u
// 822 obf: bootstrap.bet
export class Bz2Decoder {
    private constructor() {}

    // 822 obf: bootstrap.bet.n
    // 822 obf: bootstrap.bet._ecm
    static decompress(arg0: ArrayBuffer, arg1: number, arg2: ArrayBuffer, arg3: number, arg4: number): number {
        (field_5044.field_1208 as Uint8Array<ArrayBuffer> | null) = new Uint8Array(arg2);
        field_5044.field_1209 = arg4;
        (field_5044.field_1213 as Uint8Array<ArrayBuffer> | null) = new Uint8Array(arg0);
        field_5044.field_1214 = 0;
        (field_5044.field_1210 as number | null) = arg3;
        (field_5044.field_1215 as number | null) = arg1;
        (field_5044.field_1222 as number | null) = 0;
        (field_5044.field_1221 as number | null) = 0;
        (field_5044.field_1211 as number | null) = 0;
        (field_5044.field_1212 as number | null) = 0;
        (field_5044.field_1216 as number | null) = 0;
        (field_5044.field_1217 as number | null) = 0;
        (field_5044.field_1224 as number | null) = 0;
        (method_4481 as ((arg0: typeof field_5044) => void) & typeof method_4481)(field_5044);
        arg1 -= field_5044.field_1215!;
        field_5044.field_1208 = null;
        field_5044.field_1213 = null;
        return arg1;
    }
}

// 822 obf: bootstrap.bet.c
method_4481 = (arg0) => {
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
    arg0.field_1223 = 1;
    if (arg0.field_1232 === null) {
        arg0.field_1232 = new Uint32Array(new ArrayBuffer(arg0.field_1223 * 1e5 * 4));
    }
    let var25 = true;
    while (var25) {
        let var26 = method_4484(arg0);
        if (var26 == 23) {
            return;
        }
        var26 = method_4484(arg0);
        var26 = method_4484(arg0);
        var26 = method_4484(arg0);
        var26 = method_4484(arg0);
        var26 = method_4484(arg0);
        arg0.field_1224++;
        var26 = method_4484(arg0);
        var26 = method_4484(arg0);
        var26 = method_4484(arg0);
        var26 = method_4484(arg0);
        var26 = method_4485(arg0);
        if (var26 != 0) {
            arg0.field_1220 = true;
        } else {
            arg0.field_1220 = false;
        }
        arg0.field_1225 = 0;
        var26 = method_4484(arg0);
        arg0.field_1225 = (arg0.field_1225 << 8) | (var26 & 255);
        var26 = method_4484(arg0);
        arg0.field_1225 = (arg0.field_1225 << 8) | (var26 & 255);
        var26 = method_4484(arg0);
        arg0.field_1225 = (arg0.field_1225 << 8) | (var26 & 255);
        for (var3 = 0; var3 < 16; var3++) {
            var26 = method_4485(arg0);
            if (var26 == 1) {
                arg0.field_1234[var3] = true;
            } else {
                arg0.field_1234[var3] = false;
            }
        }
        for (var3 = 0; var3 < 256; var3++) {
            arg0.method_1202[var3] = false;
        }
        for (var3 = 0; var3 < 16; var3++) {
            if (arg0.field_1234[var3]) {
                for (var4 = 0; var4 < 16; var4++) {
                    var26 = method_4485(arg0);
                    if (var26 == 1) {
                        arg0.method_1202[var3 * 16 + var4] = true;
                    }
                }
            }
        }
        method_4487(arg0);
        var6 = arg0.field_1233 + 2;
        var7 = method_4486(3, arg0);
        var8 = method_4486(15, arg0);
        for (var3 = 0; var3 < var8; var3++) {
            var4 = 0;
            while (true) {
                var26 = method_4485(arg0);
                if (var26 == 0) {
                    break;
                }
                var4++;
            }
            arg0.field_1239[var3] = var4 & 255;
        }
        const var27 = new Uint8Array(new ArrayBuffer(field_5040));

        for (let var28 = 0; var28 < var7; var28++) {
            var27[var28] = var28;
        }
        for (var3 = 0; var3 < var8; var3++) {
            let var29 = arg0.field_1239[var3];
            const var30 = var27[var29];
            while (var29 > 0) {
                var27[var29] = var27[var29 - 1];
                var29--;
            }
            var27[0] = var30;
            arg0.field_1238[var3] = var30;
        }
        for (var5 = 0; var5 < var7; var5++) {
            var16 = method_4486(5, arg0);
            for (var3 = 0; var3 < var6; var3++) {
                while (true) {
                    var26 = method_4485(arg0);
                    if (var26 == 0) {
                        break;
                    }
                    var26 = method_4485(arg0);
                    if (var26 == 0) {
                        var16++;
                    } else {
                        var16--;
                    }
                }
                arg0.field_1240[var5][var3] = var16;
            }
        }
        for (var5 = 0; var5 < var7; var5++) {
            let var1 = 32;
            let var2 = 0;
            for (var3 = 0; var3 < var6; var3++) {
                if (arg0.field_1240[var5][var3] > var2) {
                    var2 = arg0.field_1240[var5][var3];
                }
                if (arg0.field_1240[var5][var3] < var1) {
                    var1 = arg0.field_1240[var5][var3];
                }
            }
            method_4488(arg0.field_1241[var5], arg0.base[var5], arg0.field_1242[var5], arg0.field_1240[var5], var1, var2, var6);
            arg0.field_1243[var5] = var1;
        }
        var9 = arg0.field_1233 + 1;
        var10 = -1;
        var11 = 0;
        for (var3 = 0; var3 <= 255; var3++) {
            arg0.field_1228[var3] = 0;
        }
        let var31 = field_5034 - 1;
        for (let var32 = 256 / field_5035 - 1; var32 >= 0; var32--) {
            for (let var33 = field_5035 - 1; var33 >= 0; var33--) {
                arg0.field_1236[var31] = (var32 * field_5035 + var33) & 255;
                var31--;
            }
            arg0.field_1237[var32] = var31 + 1;
        }
        var13 = 0;
        if (var11 == 0) {
            var10++;
            var11 = field_5041;
            var20 = arg0.field_1238[var10];
            var21 = arg0.field_1243[var20];
            var22 = arg0.field_1241[var20];
            var24 = arg0.field_1242[var20];
            var23 = arg0.base[var20];
        }
        var11--;
        var17 = var21;
        var18 = method_4486(var17, arg0);
        while (true) {
            if (var18 <= var22![var17]) {
                break;
            }
            var17++;
            var19 = method_4485(arg0);
            var18 = (var18 << 1) | var19;
        }
        var12 = var24![var18 - var23![var17]];
        while (true) {
            if (var12 == var9) {
                break;
            }
            if (var12 == field_5038 || var12 == field_5039) {
                var14 = -1;
                var15 = 1;
                do {
                    if (var12 == field_5038) {
                        var14 = var14 + 1 * var15;
                    } else if (var12 == field_5039) {
                        var14 = var14 + 2 * var15;
                    }

                    var15 = var15 * 2;
                    if (var11 == 0) {
                        var10++;
                        var11 = field_5041;
                        var20 = arg0.field_1238[var10];
                        var21 = arg0.field_1243[var20];
                        var22 = arg0.field_1241[var20];
                        var24 = arg0.field_1242[var20];
                        var23 = arg0.base[var20];
                    }
                    var11--;
                    var17 = var21;
                    var18 = method_4486(var17, arg0);
                    while (true) {
                        if (var18 <= var22![var17]) {
                            break;
                        }
                        var17++;
                        var19 = method_4485(arg0);
                        var18 = (var18 << 1) | var19;
                    }
                    var12 = var24![var18 - var23![var17]];
                } while (var12 == field_5038 || var12 == field_5039);
                var14++;
                var26 = arg0.field_1235[arg0.field_1236[arg0.field_1237[0]] & 255];
                arg0.field_1228[var26 & 255] += var14;
                while (var14 > 0) {
                    arg0.field_1232[var13] = var26 & 255;
                    var13++;
                    var14--;
                }
                continue;
            } else {
                let var34 = var12 - 1;
                if (var34 < field_5035) {
                    const var35 = arg0.field_1237[0];
                    var26 = arg0.field_1236[var35 + var34];
                    while (var34 > 3) {
                        const var36 = var35 + var34;
                        arg0.field_1236[var36] = arg0.field_1236[var36 - 1];
                        arg0.field_1236[var36 - 1] = arg0.field_1236[var36 - 2];
                        arg0.field_1236[var36 - 2] = arg0.field_1236[var36 - 3];
                        arg0.field_1236[var36 - 3] = arg0.field_1236[var36 - 4];
                        var34 -= 4;
                    }
                    while (var34 > 0) {
                        arg0.field_1236[var35 + var34] = arg0.field_1236[var35 + var34 - 1];
                        var34--;
                    }
                    arg0.field_1236[var35] = var26;
                } else {
                    let var37 = Math.floor(var34 / field_5035);
                    const var38 = var34 % field_5035;
                    let var39 = arg0.field_1237[var37] + var38;
                    var26 = arg0.field_1236[var39];
                    while (var39 > arg0.field_1237[var37]) {
                        arg0.field_1236[var39] = arg0.field_1236[var39 - 1];
                        var39--;
                    }
                    arg0.field_1237[var37]++;
                    while (var37 > 0) {
                        arg0.field_1237[var37]--;
                        arg0.field_1236[arg0.field_1237[var37]] = arg0.field_1236[arg0.field_1237[var37 - 1] + field_5035 - 1];
                        var37--;
                    }
                    arg0.field_1237[0]--;
                    arg0.field_1236[arg0.field_1237[0]] = var26;
                    if (arg0.field_1237[0] == 0) {
                        var31 = field_5034 - 1;
                        for (let var40 = 256 / field_5035 - 1; var40 >= 0; var40--) {
                            for (let var41 = field_5035 - 1; var41 >= 0; var41--) {
                                arg0.field_1236[var31] = arg0.field_1236[arg0.field_1237[var40] + var41];
                                var31--;
                            }
                            arg0.field_1237[var40] = var31 + 1;
                        }
                    }
                }
                arg0.field_1228[arg0.field_1235[var26 & 255] & 255]++;
                arg0.field_1232[var13] = arg0.field_1235[var26 & 255] & 255;
                var13++;
                if (var11 == 0) {
                    var10++;
                    var11 = field_5041;
                    var20 = arg0.field_1238[var10];
                    var21 = arg0.field_1243[var20];
                    var22 = arg0.field_1241[var20];
                    var24 = arg0.field_1242[var20];
                    var23 = arg0.base[var20];
                }
                var11--;
                var17 = var21;
                var18 = method_4486(var17, arg0);
                while (true) {
                    if (var18 <= var22![var17]) {
                        break;
                    }
                    var17++;
                    var19 = method_4485(arg0);
                    var18 = (var18 << 1) | var19;
                }
                var12 = var24![var18 - var23![var17]];
                continue;
            }
        }
        arg0.field_1219 = 0;
        arg0.field_1218 = 0;
        arg0.field_1230[0] = 0;
        for (var3 = 1; var3 <= 256; var3++) {
            arg0.field_1230[var3] = arg0.field_1228[var3 - 1];
        }
        for (var3 = 1; var3 <= 256; var3++) {
            arg0.field_1230[var3] += arg0.field_1230[var3 - 1];
        }
        for (var3 = 0; var3 < var13; var3++) {
            var26 = arg0.field_1232[var3] & 255;
            arg0.field_1232[arg0.field_1230[var26 & 255]] |= var3 << 8;
            arg0.field_1230[var26 & 255]++;
        }
        arg0.field_1226 = arg0.field_1232[arg0.field_1225] >> 8;
        arg0.field_1229 = 0;
        arg0.field_1226 = arg0.field_1232[arg0.field_1226];
        arg0.field_1227 = arg0.field_1226 & 255;
        arg0.field_1226 >>= 8;
        arg0.field_1229++;
        arg0.field_1244 = var13;
        method_4483(arg0);
        if (arg0.field_1229 == arg0.field_1244 + 1 && arg0.field_1219 == 0) {
            var25 = true;
        } else {
            var25 = false;
        }
    }
    return;
};

// 822 obf: bootstrap.bet.x
const method_4483 = (arg0: {
    // 822 obf: bootstrap._gvs
    field_1218: number;
    // 822 obf: bootstrap._gvu
    field_1219: number;
    // 822 obf: bootstrap._gwh
    field_1229: number;
    // 822 obf: bootstrap._gwf
    field_1227: number;
    // 822 obf: bootstrap._gwn
    field_1232: Uint32Array;
    // 822 obf: bootstrap._gwd
    field_1226: number;
    // 822 obf: bootstrap._gvk
    field_1213: Uint8Array | null;
    // 822 obf: bootstrap._gvm
    field_1214: number;
    // 822 obf: bootstrap._gvo
    field_1215: number;
    // 822 obf: bootstrap._gxa
    field_1244: number;
    // 822 obf: bootstrap._gvq
    field_1216: number;
    // 822 obf: bootstrap._gvr
    field_1217: number;
}): void => {
    let var1: number;
    let var2 = arg0.field_1218;
    let var3 = arg0.field_1219;
    let var4 = arg0.field_1229;
    let var5 = arg0.field_1227;
    const var6 = arg0.field_1232;
    let var7 = arg0.field_1226;
    const var8 = arg0.field_1213;
    let var9 = arg0.field_1214;
    let var10 = arg0.field_1215;
    const var11 = var10;
    const var12 = arg0.field_1244 + 1;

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
    const var13 = arg0.field_1216;
    arg0.field_1216 += var11 - var10;
    if (arg0.field_1216 < var13) {
        arg0.field_1217++;
    }
    arg0.field_1218 = var2;
    arg0.field_1219 = var3;
    arg0.field_1229 = var4;
    arg0.field_1227 = var5;
    arg0.field_1232 = var6;
    arg0.field_1226 = var7;
    arg0.field_1213 = var8;
    arg0.field_1214 = var9;
    arg0.field_1215 = var10;
};

// 822 obf: bootstrap.bet.C
const method_4484 = (arg0: {
    // 822 obf: bootstrap._gvx
    field_1222: number;
    // 822 obf: bootstrap._gvw
    field_1221: number;
    // 822 obf: bootstrap._gve
    field_1208: Uint8Array | null;
    // 822 obf: bootstrap._gvf
    field_1209: number;
    // 822 obf: bootstrap._gvg
    field_1210: number;
    // 822 obf: bootstrap._gvh
    field_1211: number;
    // 822 obf: bootstrap._gvi
    field_1212: number;
}): number => method_4486(8, arg0);

// 822 obf: bootstrap.bet.v
const method_4485 = (arg0: {
    // 822 obf: bootstrap._gvx
    field_1222: number;
    // 822 obf: bootstrap._gvw
    field_1221: number;
    // 822 obf: bootstrap._gve
    field_1208: Uint8Array | null;
    // 822 obf: bootstrap._gvf
    field_1209: number;
    // 822 obf: bootstrap._gvg
    field_1210: number;
    // 822 obf: bootstrap._gvh
    field_1211: number;
    // 822 obf: bootstrap._gvi
    field_1212: number;
}): number => method_4486(1, arg0);

// 822 obf: bootstrap.bet.m
const method_4486 = (
    arg0: number,
    arg1: {
        // 822 obf: bootstrap._gvx
        field_1222: number;
        // 822 obf: bootstrap._gvw
        field_1221: number;
        // 822 obf: bootstrap._gve
        field_1208: Uint8Array | null;
        // 822 obf: bootstrap._gvf
        field_1209: number;
        // 822 obf: bootstrap._gvg
        field_1210: number;
        // 822 obf: bootstrap._gvh
        field_1211: number;
        // 822 obf: bootstrap._gvi
        field_1212: number;
    }
) => {
    while (true) {
        if (arg1.field_1222 >= arg0) {
            const var1 = (arg1.field_1221 >> (arg1.field_1222 - arg0)) & ((1 << arg0) - 1);
            arg1.field_1222 -= arg0;
            return var1;
        }
        arg1.field_1221 = (arg1.field_1221 << 8) | (arg1.field_1208![arg1.field_1209] & 255);
        arg1.field_1222 += 8;
        arg1.field_1209++;
        arg1.field_1210--;
        arg1.field_1211++;
        if (arg1.field_1211 == 0) {
            arg1.field_1212++;
        }
    }
};

// 822 obf: bootstrap.bet.j
const method_4487 = (arg0: {
    // 822 obf: bootstrap._gwo
    field_1233: number;
    // 822 obf: bootstrap._gwp
    method_1202: boolean[];
    // 822 obf: bootstrap._gwr
    field_1235: number[];
}): void => {
    arg0.field_1233 = 0;
    for (let var1 = 0; var1 < 256; var1++) {
        if (arg0.method_1202[var1]) {
            arg0.field_1235[arg0.field_1233] = var1 & 255;
            arg0.field_1233++;
        }
    }
};

// 822 obf: bootstrap.bet.g
const method_4488 = (arg0: number[], arg1: number[], arg2: number[], arg3: number[], arg4: number, arg5: number, arg6: number): void => {
    let var1 = 0;
    for (let var2 = arg4; var2 <= arg5; var2++) {
        for (let var3 = 0; var3 < arg6; var3++) {
            if (arg3[var3] == var2) {
                arg2[var1] = var3;
                var1++;
            }
        }
    }
    for (let var2 = 0; var2 < field_5037; var2++) {
        arg1[var2] = 0;
    }
    for (let var2 = 0; var2 < arg6; var2++) {
        arg1[arg3[var2] + 1]++;
    }
    for (let var2 = 1; var2 < field_5037; var2++) {
        arg1[var2] += arg1[var2 - 1];
    }
    for (let var2 = 0; var2 < field_5037; var2++) {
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
