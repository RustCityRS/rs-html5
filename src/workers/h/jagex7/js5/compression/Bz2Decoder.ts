import { Bz2State } from './Bz2State';

// 858 obf: h.hec.b
let method_6224: (arg0: {
    // 858 obf: h._gje
    field_8103: number;
    // 858 obf: h._gjf
    field_8112: Uint32Array;
    // 858 obf: h._gjd
    field_8104: number;
    // 858 obf: h._gjg
    field_8100: boolean;
    // 858 obf: h._gji
    field_8105: number;
    // 858 obf: h._mcn
    field_8115: boolean[];
    // 858 obf: h._mcl
    field_8114: boolean[];
    // 858 obf: h._gjy
    field_8113: number;
    // 858 obf: h._mcw
    field_8120: number[];
    // 858 obf: h._mcu
    field_8119: number[];
    // 858 obf: h._ein
    field_8121: number[][];
    // 858 obf: h._mcy
    field_8122: number[][];
    // 858 obf: h._cue
    base: number[][];
    // 858 obf: h._mcz
    field_8123: number[][];
    // 858 obf: h._mdb
    field_8124: number[];
    // 858 obf: h._mci
    field_8108: number[];
    // 858 obf: h._mcq
    field_8117: number[];
    // 858 obf: h._mcs
    field_8118: number[];
    // 858 obf: h._mcp
    field_8116: number[];
    // 858 obf: h._gjm
    field_8099: number;
    // 858 obf: h._gjn
    field_8098: number;
    // 858 obf: h._mcj
    field_8110: number[];
    // 858 obf: h._gjp
    field_8106: number;
    // 858 obf: h._gjq
    field_8109: number;
    // 858 obf: h._gjs
    field_8107: number;
    // 858 obf: h._gju
    field_8125: number;
    // 858 obf: h._gip
    field_8093: Uint8Array | null;
    // 858 obf: h._gir
    field_8094: number;
    // 858 obf: h._git
    field_8095: number;
    // 858 obf: h._gjb
    field_8096: number;
    // 858 obf: h._gjc
    field_8097: number;
    // 858 obf: h._giv
    field_8102: number;
    // 858 obf: h._gix
    field_8101: number;
    // 858 obf: h._gil
    field_8088: Uint8Array | null;
    // 858 obf: h._gin
    field_8089: number;
    // 858 obf: h._gis
    field_8090: number;
    // 858 obf: h._giy
    field_8091: number;
    // 858 obf: h._giz
    field_8092: number;
}) => void;

// 858 obf: h.hec.u
const field_8250 = 1;
// 858 obf: h.hec.i
const field_8251 = 2;
// 858 obf: h.hec.l
const field_8252 = 10;
// 858 obf: h.hec.n
const field_8253 = 14;
// 858 obf: h.hec.A
const field_8254 = 0;
// 858 obf: h.hec.o
const field_8255 = 4;
// 858 obf: h.hec.g
const field_8256 = 4096;
// 858 obf: h.hec.z
const field_8257 = 16;
// 858 obf: h.hec.v
const field_8258 = 258;
// 858 obf: h.hec.k
const field_8259 = 23;
// 858 obf: h.hec.f
const field_8260 = 0;
// 858 obf: h.hec.d
const field_8261 = 1;
// 858 obf: h.hec.t
const field_8262 = 6;
// 858 obf: h.hec.m
const field_8263 = 50;
// 858 obf: h.hec.c
const field_8264 = 4;
// 858 obf: h.hec.x
const field_8265 = 2 + 9e5 / field_8263;
// 858 obf: h.hec.a
const field_8266 = new Bz2State();
// 858 obf: h.hec.p
// 858 obf: h.hec
export class Bz2Decoder {
    private constructor() {}

    // 858 obf: h.hec.s
    // 858 obf: h.hec._fqk
    static decompress(arg0: ArrayBuffer, arg1: number, arg2: ArrayBuffer, arg3: number, arg4: number): number {
        (field_8266.field_8088 as Uint8Array<ArrayBuffer> | null) = new Uint8Array(arg2);
        field_8266.field_8089 = arg4;
        (field_8266.field_8093 as Uint8Array<ArrayBuffer> | null) = new Uint8Array(arg0);
        field_8266.field_8094 = 0;
        (field_8266.field_8090 as number | null) = arg3;
        (field_8266.field_8095 as number | null) = arg1;
        (field_8266.field_8102 as number | null) = 0;
        (field_8266.field_8101 as number | null) = 0;
        (field_8266.field_8091 as number | null) = 0;
        (field_8266.field_8092 as number | null) = 0;
        (field_8266.field_8096 as number | null) = 0;
        (field_8266.field_8097 as number | null) = 0;
        (field_8266.field_8104 as number | null) = 0;
        (method_6224 as ((arg0: typeof field_8266) => void) & typeof method_6224)(field_8266);
        arg1 -= field_8266.field_8095!;
        field_8266.field_8088 = null;
        field_8266.field_8093 = null;
        return arg1;
    }
}

// 858 obf: h.hec.b
method_6224 = (arg0) => {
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
    arg0.field_8103 = 1;
    if (arg0.field_8112 === null) {
        arg0.field_8112 = new Uint32Array(new ArrayBuffer(arg0.field_8103 * 1e5 * 4));
    }
    let var25 = true;
    while (var25) {
        let var26 = method_6227(arg0);
        if (var26 == 23) {
            return;
        }
        var26 = method_6227(arg0);
        var26 = method_6227(arg0);
        var26 = method_6227(arg0);
        var26 = method_6227(arg0);
        var26 = method_6227(arg0);
        arg0.field_8104++;
        var26 = method_6227(arg0);
        var26 = method_6227(arg0);
        var26 = method_6227(arg0);
        var26 = method_6227(arg0);
        var26 = method_6228(arg0);
        if (var26 != 0) {
            arg0.field_8100 = true;
        } else {
            arg0.field_8100 = false;
        }
        arg0.field_8105 = 0;
        var26 = method_6227(arg0);
        arg0.field_8105 = (arg0.field_8105 << 8) | (var26 & 255);
        var26 = method_6227(arg0);
        arg0.field_8105 = (arg0.field_8105 << 8) | (var26 & 255);
        var26 = method_6227(arg0);
        arg0.field_8105 = (arg0.field_8105 << 8) | (var26 & 255);
        for (var3 = 0; var3 < 16; var3++) {
            var26 = method_6228(arg0);
            if (var26 == 1) {
                arg0.field_8115[var3] = true;
            } else {
                arg0.field_8115[var3] = false;
            }
        }
        for (var3 = 0; var3 < 256; var3++) {
            arg0.field_8114[var3] = false;
        }
        for (var3 = 0; var3 < 16; var3++) {
            if (arg0.field_8115[var3]) {
                for (var4 = 0; var4 < 16; var4++) {
                    var26 = method_6228(arg0);
                    if (var26 == 1) {
                        arg0.field_8114[var3 * 16 + var4] = true;
                    }
                }
            }
        }
        method_6230(arg0);
        var6 = arg0.field_8113 + 2;
        var7 = method_6229(3, arg0);
        var8 = method_6229(15, arg0);
        for (var3 = 0; var3 < var8; var3++) {
            var4 = 0;
            while (true) {
                var26 = method_6228(arg0);
                if (var26 == 0) {
                    break;
                }
                var4++;
            }
            arg0.field_8120[var3] = var4 & 255;
        }
        const var27 = new Uint8Array(new ArrayBuffer(field_8262));

        for (let var28 = 0; var28 < var7; var28++) {
            var27[var28] = var28;
        }
        for (var3 = 0; var3 < var8; var3++) {
            let var29 = arg0.field_8120[var3];
            const var30 = var27[var29];
            while (var29 > 0) {
                var27[var29] = var27[var29 - 1];
                var29--;
            }
            var27[0] = var30;
            arg0.field_8119[var3] = var30;
        }
        for (var5 = 0; var5 < var7; var5++) {
            var16 = method_6229(5, arg0);
            for (var3 = 0; var3 < var6; var3++) {
                while (true) {
                    var26 = method_6228(arg0);
                    if (var26 == 0) {
                        break;
                    }
                    var26 = method_6228(arg0);
                    if (var26 == 0) {
                        var16++;
                    } else {
                        var16--;
                    }
                }
                arg0.field_8121[var5][var3] = var16;
            }
        }
        for (var5 = 0; var5 < var7; var5++) {
            let var1 = 32;
            let var2 = 0;
            for (var3 = 0; var3 < var6; var3++) {
                if (arg0.field_8121[var5][var3] > var2) {
                    var2 = arg0.field_8121[var5][var3];
                }
                if (arg0.field_8121[var5][var3] < var1) {
                    var1 = arg0.field_8121[var5][var3];
                }
            }
            method_6231(arg0.field_8122[var5], arg0.base[var5], arg0.field_8123[var5], arg0.field_8121[var5], var1, var2, var6);
            arg0.field_8124[var5] = var1;
        }
        var9 = arg0.field_8113 + 1;
        var10 = -1;
        var11 = 0;
        for (var3 = 0; var3 <= 255; var3++) {
            arg0.field_8108[var3] = 0;
        }
        let var31 = field_8256 - 1;
        for (let var32 = 256 / field_8257 - 1; var32 >= 0; var32--) {
            for (let var33 = field_8257 - 1; var33 >= 0; var33--) {
                arg0.field_8117[var31] = (var32 * field_8257 + var33) & 255;
                var31--;
            }
            arg0.field_8118[var32] = var31 + 1;
        }
        var13 = 0;
        if (var11 == 0) {
            var10++;
            var11 = field_8263;
            var20 = arg0.field_8119[var10];
            var21 = arg0.field_8124[var20];
            var22 = arg0.field_8122[var20];
            var24 = arg0.field_8123[var20];
            var23 = arg0.base[var20];
        }
        var11--;
        var17 = var21;
        var18 = method_6229(var17, arg0);
        while (true) {
            if (var18 <= var22![var17]) {
                break;
            }
            var17++;
            var19 = method_6228(arg0);
            var18 = (var18 << 1) | var19;
        }
        var12 = var24![var18 - var23![var17]];
        while (true) {
            if (var12 == var9) {
                break;
            }
            if (var12 == field_8260 || var12 == field_8261) {
                var14 = -1;
                var15 = 1;
                do {
                    if (var12 == field_8260) {
                        var14 = var14 + 1 * var15;
                    } else if (var12 == field_8261) {
                        var14 = var14 + 2 * var15;
                    }

                    var15 = var15 * 2;
                    if (var11 == 0) {
                        var10++;
                        var11 = field_8263;
                        var20 = arg0.field_8119[var10];
                        var21 = arg0.field_8124[var20];
                        var22 = arg0.field_8122[var20];
                        var24 = arg0.field_8123[var20];
                        var23 = arg0.base[var20];
                    }
                    var11--;
                    var17 = var21;
                    var18 = method_6229(var17, arg0);
                    while (true) {
                        if (var18 <= var22![var17]) {
                            break;
                        }
                        var17++;
                        var19 = method_6228(arg0);
                        var18 = (var18 << 1) | var19;
                    }
                    var12 = var24![var18 - var23![var17]];
                } while (var12 == field_8260 || var12 == field_8261);
                var14++;
                var26 = arg0.field_8116[arg0.field_8117[arg0.field_8118[0]] & 255];
                arg0.field_8108[var26 & 255] += var14;
                while (var14 > 0) {
                    arg0.field_8112[var13] = var26 & 255;
                    var13++;
                    var14--;
                }
                continue;
            } else {
                let var34 = var12 - 1;
                if (var34 < field_8257) {
                    const var35 = arg0.field_8118[0];
                    var26 = arg0.field_8117[var35 + var34];
                    while (var34 > 3) {
                        const var36 = var35 + var34;
                        arg0.field_8117[var36] = arg0.field_8117[var36 - 1];
                        arg0.field_8117[var36 - 1] = arg0.field_8117[var36 - 2];
                        arg0.field_8117[var36 - 2] = arg0.field_8117[var36 - 3];
                        arg0.field_8117[var36 - 3] = arg0.field_8117[var36 - 4];
                        var34 -= 4;
                    }
                    while (var34 > 0) {
                        arg0.field_8117[var35 + var34] = arg0.field_8117[var35 + var34 - 1];
                        var34--;
                    }
                    arg0.field_8117[var35] = var26;
                } else {
                    let var37 = Math.floor(var34 / field_8257);
                    const var38 = var34 % field_8257;
                    let var39 = arg0.field_8118[var37] + var38;
                    var26 = arg0.field_8117[var39];
                    while (var39 > arg0.field_8118[var37]) {
                        arg0.field_8117[var39] = arg0.field_8117[var39 - 1];
                        var39--;
                    }
                    arg0.field_8118[var37]++;
                    while (var37 > 0) {
                        arg0.field_8118[var37]--;
                        arg0.field_8117[arg0.field_8118[var37]] = arg0.field_8117[arg0.field_8118[var37 - 1] + field_8257 - 1];
                        var37--;
                    }
                    arg0.field_8118[0]--;
                    arg0.field_8117[arg0.field_8118[0]] = var26;
                    if (arg0.field_8118[0] == 0) {
                        var31 = field_8256 - 1;
                        for (let var40 = 256 / field_8257 - 1; var40 >= 0; var40--) {
                            for (let var41 = field_8257 - 1; var41 >= 0; var41--) {
                                arg0.field_8117[var31] = arg0.field_8117[arg0.field_8118[var40] + var41];
                                var31--;
                            }
                            arg0.field_8118[var40] = var31 + 1;
                        }
                    }
                }
                arg0.field_8108[arg0.field_8116[var26 & 255] & 255]++;
                arg0.field_8112[var13] = arg0.field_8116[var26 & 255] & 255;
                var13++;
                if (var11 == 0) {
                    var10++;
                    var11 = field_8263;
                    var20 = arg0.field_8119[var10];
                    var21 = arg0.field_8124[var20];
                    var22 = arg0.field_8122[var20];
                    var24 = arg0.field_8123[var20];
                    var23 = arg0.base[var20];
                }
                var11--;
                var17 = var21;
                var18 = method_6229(var17, arg0);
                while (true) {
                    if (var18 <= var22![var17]) {
                        break;
                    }
                    var17++;
                    var19 = method_6228(arg0);
                    var18 = (var18 << 1) | var19;
                }
                var12 = var24![var18 - var23![var17]];
                continue;
            }
        }
        arg0.field_8099 = 0;
        arg0.field_8098 = 0;
        arg0.field_8110[0] = 0;
        for (var3 = 1; var3 <= 256; var3++) {
            arg0.field_8110[var3] = arg0.field_8108[var3 - 1];
        }
        for (var3 = 1; var3 <= 256; var3++) {
            arg0.field_8110[var3] += arg0.field_8110[var3 - 1];
        }
        for (var3 = 0; var3 < var13; var3++) {
            var26 = arg0.field_8112[var3] & 255;
            arg0.field_8112[arg0.field_8110[var26 & 255]] |= var3 << 8;
            arg0.field_8110[var26 & 255]++;
        }
        arg0.field_8106 = arg0.field_8112[arg0.field_8105] >> 8;
        arg0.field_8109 = 0;
        arg0.field_8106 = arg0.field_8112[arg0.field_8106];
        arg0.field_8107 = arg0.field_8106 & 255;
        arg0.field_8106 >>= 8;
        arg0.field_8109++;
        arg0.field_8125 = var13;
        method_6226(arg0);
        if (arg0.field_8109 == arg0.field_8125 + 1 && arg0.field_8099 == 0) {
            var25 = true;
        } else {
            var25 = false;
        }
    }
    return;
};

// 858 obf: h.hec.r
const method_6226 = (arg0: {
    // 858 obf: h._gjn
    field_8098: number;
    // 858 obf: h._gjm
    field_8099: number;
    // 858 obf: h._gjq
    field_8109: number;
    // 858 obf: h._gjs
    field_8107: number;
    // 858 obf: h._gjf
    field_8112: Uint32Array;
    // 858 obf: h._gjp
    field_8106: number;
    // 858 obf: h._gip
    field_8093: Uint8Array | null;
    // 858 obf: h._gir
    field_8094: number;
    // 858 obf: h._git
    field_8095: number;
    // 858 obf: h._gju
    field_8125: number;
    // 858 obf: h._gjb
    field_8096: number;
    // 858 obf: h._gjc
    field_8097: number;
}): void => {
    let var1: number;
    let var2 = arg0.field_8098;
    let var3 = arg0.field_8099;
    let var4 = arg0.field_8109;
    let var5 = arg0.field_8107;
    const var6 = arg0.field_8112;
    let var7 = arg0.field_8106;
    const var8 = arg0.field_8093;
    let var9 = arg0.field_8094;
    let var10 = arg0.field_8095;
    const var11 = var10;
    const var12 = arg0.field_8125 + 1;

    _gjw: while (true) {
        if (var3 > 0) {
            while (true) {
                if (var10 == 0) {
                    break _gjw;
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
                break _gjw;
            }
            var8![var9] = var2;
            var9++;
            var10--;
        }
        while (true) {
            if (var4 == var12) {
                var3 = 0;
                break _gjw;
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
                    break _gjw;
                }
                var8![var9] = var2;
                var9++;
                var10--;
                continue;
            }
            if (var4 == var12) {
                if (var10 == 0) {
                    var3 = 1;
                    break _gjw;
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
    const var13 = arg0.field_8096;
    arg0.field_8096 += var11 - var10;
    if (arg0.field_8096 < var13) {
        arg0.field_8097++;
    }
    arg0.field_8098 = var2;
    arg0.field_8099 = var3;
    arg0.field_8109 = var4;
    arg0.field_8107 = var5;
    arg0.field_8112 = var6;
    arg0.field_8106 = var7;
    arg0.field_8093 = var8;
    arg0.field_8094 = var9;
    arg0.field_8095 = var10;
};

// 858 obf: h.hec.y
const method_6227 = (arg0: {
    // 858 obf: h._giv
    field_8102: number;
    // 858 obf: h._gix
    field_8101: number;
    // 858 obf: h._gil
    field_8088: Uint8Array | null;
    // 858 obf: h._gin
    field_8089: number;
    // 858 obf: h._gis
    field_8090: number;
    // 858 obf: h._giy
    field_8091: number;
    // 858 obf: h._giz
    field_8092: number;
}): number => method_6229(8, arg0);

// 858 obf: h.hec.q
const method_6228 = (arg0: {
    // 858 obf: h._giv
    field_8102: number;
    // 858 obf: h._gix
    field_8101: number;
    // 858 obf: h._gil
    field_8088: Uint8Array | null;
    // 858 obf: h._gin
    field_8089: number;
    // 858 obf: h._gis
    field_8090: number;
    // 858 obf: h._giy
    field_8091: number;
    // 858 obf: h._giz
    field_8092: number;
}): number => method_6229(1, arg0);

// 858 obf: h.hec.j
const method_6229 = (
    arg0: number,
    arg1: {
        // 858 obf: h._giv
        field_8102: number;
        // 858 obf: h._gix
        field_8101: number;
        // 858 obf: h._gil
        field_8088: Uint8Array | null;
        // 858 obf: h._gin
        field_8089: number;
        // 858 obf: h._gis
        field_8090: number;
        // 858 obf: h._giy
        field_8091: number;
        // 858 obf: h._giz
        field_8092: number;
    }
) => {
    while (true) {
        if (arg1.field_8102 >= arg0) {
            const var1 = (arg1.field_8101 >> (arg1.field_8102 - arg0)) & ((1 << arg0) - 1);
            arg1.field_8102 -= arg0;
            return var1;
        }
        arg1.field_8101 = (arg1.field_8101 << 8) | (arg1.field_8088![arg1.field_8089] & 255);
        arg1.field_8102 += 8;
        arg1.field_8089++;
        arg1.field_8090--;
        arg1.field_8091++;
        if (arg1.field_8091 == 0) {
            arg1.field_8092++;
        }
    }
};

// 858 obf: h.hec.h
const method_6230 = (arg0: {
    // 858 obf: h._gjy
    field_8113: number;
    // 858 obf: h._mcl
    field_8114: boolean[];
    // 858 obf: h._mcp
    field_8116: number[];
}): void => {
    arg0.field_8113 = 0;
    for (let var1 = 0; var1 < 256; var1++) {
        if (arg0.field_8114[var1]) {
            arg0.field_8116[arg0.field_8113] = var1 & 255;
            arg0.field_8113++;
        }
    }
};

// 858 obf: h.hec.e
const method_6231 = (arg0: number[], arg1: number[], arg2: number[], arg3: number[], arg4: number, arg5: number, arg6: number): void => {
    let var1 = 0;
    for (let var2 = arg4; var2 <= arg5; var2++) {
        for (let var3 = 0; var3 < arg6; var3++) {
            if (arg3[var3] == var2) {
                arg2[var1] = var3;
                var1++;
            }
        }
    }
    for (let var2 = 0; var2 < field_8259; var2++) {
        arg1[var2] = 0;
    }
    for (let var2 = 0; var2 < arg6; var2++) {
        arg1[arg3[var2] + 1]++;
    }
    for (let var2 = 1; var2 < field_8259; var2++) {
        arg1[var2] += arg1[var2 - 1];
    }
    for (let var2 = 0; var2 < field_8259; var2++) {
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
