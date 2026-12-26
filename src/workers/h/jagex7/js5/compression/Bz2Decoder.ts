import { Bz2State } from './Bz2State';

// 783 obf: h.bet.c
let method_7289: (arg0: {
    // 783 obf: h._gvy
    field_9495: number;
    // 783 obf: h._gwn
    field_9504: Uint32Array;
    // 783 obf: h._gwa
    field_9496: number;
    // 783 obf: h._gvv
    field_9492: boolean;
    // 783 obf: h._gwb
    field_9497: number;
    // 783 obf: h._gwq
    field_9507: boolean[];
    // 783 obf: h._gwp
    field_9506: boolean[];
    // 783 obf: h._gwo
    field_9505: number;
    // 783 obf: h._gwv
    field_9512: number[];
    // 783 obf: h._gwu
    field_9511: number[];
    // 783 obf: h._eod
    field_9513: number[][];
    // 783 obf: h._gww
    field_9514: number[][];
    // 783 obf: h._cjb
    base: number[][];
    // 783 obf: h._gwx
    field_9515: number[][];
    // 783 obf: h._gwz
    field_9516: number[];
    // 783 obf: h._gwg
    field_9500: number[];
    // 783 obf: h._gws
    field_9509: number[];
    // 783 obf: h._gwt
    field_9510: number[];
    // 783 obf: h._gwr
    field_9508: number[];
    // 783 obf: h._gvu
    field_9491: number;
    // 783 obf: h._gvs
    field_9490: number;
    // 783 obf: h._gwj
    field_9502: number[];
    // 783 obf: h._gwd
    field_9498: number;
    // 783 obf: h._gwh
    field_9501: number;
    // 783 obf: h._gwf
    field_9499: number;
    // 783 obf: h._gxa
    field_9517: number;
    // 783 obf: h._gvk
    field_9485: Uint8Array | null;
    // 783 obf: h._gvm
    field_9486: number;
    // 783 obf: h._gvo
    field_9487: number;
    // 783 obf: h._gvq
    field_9488: number;
    // 783 obf: h._gvr
    field_9489: number;
    // 783 obf: h._gvx
    field_9494: number;
    // 783 obf: h._gvw
    field_9493: number;
    // 783 obf: h._gve
    field_9480: Uint8Array | null;
    // 783 obf: h._gvf
    field_9481: number;
    // 783 obf: h._gvg
    field_9482: number;
    // 783 obf: h._gvh
    field_9483: number;
    // 783 obf: h._gvi
    field_9484: number;
}) => void;

// 783 obf: h.bet.z
const field_9643 = 1;
// 783 obf: h.bet.k
const field_9644 = 2;
// 783 obf: h.bet.q
const field_9645 = 10;
// 783 obf: h.bet.s
const field_9646 = 14;
// 783 obf: h.bet.D
const field_9647 = 0;
// 783 obf: h.bet.t
const field_9648 = 4;
// 783 obf: h.bet.i
const field_9649 = 4096;
// 783 obf: h.bet.b
const field_9650 = 16;
// 783 obf: h.bet.A
const field_9651 = 258;
// 783 obf: h.bet.o
const field_9652 = 23;
// 783 obf: h.bet.h
const field_9653 = 0;
// 783 obf: h.bet.e
const field_9654 = 1;
// 783 obf: h.bet.y
const field_9655 = 6;
// 783 obf: h.bet.r
const field_9656 = 50;
// 783 obf: h.bet.d
const field_9657 = 4;
// 783 obf: h.bet.B
const field_9658 = 2 + 9e5 / field_9656;
// 783 obf: h.bet.a
const field_9659 = new Bz2State();
// 783 obf: h.bet.u
// 783 obf: h.bet
export class Bz2Decoder {
    private constructor() {}

    // 783 obf: h.bet.n
    // 783 obf: h.bet._ecm
    static decompress(arg0: ArrayBuffer, arg1: number, arg2: ArrayBuffer, arg3: number, arg4: number): number {
        (field_9659.field_9480 as Uint8Array<ArrayBuffer> | null) = new Uint8Array(arg2);
        field_9659.field_9481 = arg4;
        (field_9659.field_9485 as Uint8Array<ArrayBuffer> | null) = new Uint8Array(arg0);
        field_9659.field_9486 = 0;
        (field_9659.field_9482 as number | null) = arg3;
        (field_9659.field_9487 as number | null) = arg1;
        (field_9659.field_9494 as number | null) = 0;
        (field_9659.field_9493 as number | null) = 0;
        (field_9659.field_9483 as number | null) = 0;
        (field_9659.field_9484 as number | null) = 0;
        (field_9659.field_9488 as number | null) = 0;
        (field_9659.field_9489 as number | null) = 0;
        (field_9659.field_9496 as number | null) = 0;
        (method_7289 as ((arg0: typeof field_9659) => void) & typeof method_7289)(field_9659);
        arg1 -= field_9659.field_9487!;
        field_9659.field_9480 = null;
        field_9659.field_9485 = null;
        return arg1;
    }
}

// 783 obf: h.bet.c
method_7289 = (arg0) => {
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
    arg0.field_9495 = 1;
    if (arg0.field_9504 === null) {
        arg0.field_9504 = new Uint32Array(new ArrayBuffer(arg0.field_9495 * 1e5 * 4));
    }
    let var25 = true;
    while (var25) {
        let var26 = method_7292(arg0);
        if (var26 == 23) {
            return;
        }
        var26 = method_7292(arg0);
        var26 = method_7292(arg0);
        var26 = method_7292(arg0);
        var26 = method_7292(arg0);
        var26 = method_7292(arg0);
        arg0.field_9496++;
        var26 = method_7292(arg0);
        var26 = method_7292(arg0);
        var26 = method_7292(arg0);
        var26 = method_7292(arg0);
        var26 = method_7293(arg0);
        if (var26 != 0) {
            arg0.field_9492 = true;
        } else {
            arg0.field_9492 = false;
        }
        arg0.field_9497 = 0;
        var26 = method_7292(arg0);
        arg0.field_9497 = (arg0.field_9497 << 8) | (var26 & 255);
        var26 = method_7292(arg0);
        arg0.field_9497 = (arg0.field_9497 << 8) | (var26 & 255);
        var26 = method_7292(arg0);
        arg0.field_9497 = (arg0.field_9497 << 8) | (var26 & 255);
        for (var3 = 0; var3 < 16; var3++) {
            var26 = method_7293(arg0);
            if (var26 == 1) {
                arg0.field_9507[var3] = true;
            } else {
                arg0.field_9507[var3] = false;
            }
        }
        for (var3 = 0; var3 < 256; var3++) {
            arg0.field_9506[var3] = false;
        }
        for (var3 = 0; var3 < 16; var3++) {
            if (arg0.field_9507[var3]) {
                for (var4 = 0; var4 < 16; var4++) {
                    var26 = method_7293(arg0);
                    if (var26 == 1) {
                        arg0.field_9506[var3 * 16 + var4] = true;
                    }
                }
            }
        }
        method_7295(arg0);
        var6 = arg0.field_9505 + 2;
        var7 = method_7294(3, arg0);
        var8 = method_7294(15, arg0);
        for (var3 = 0; var3 < var8; var3++) {
            var4 = 0;
            while (true) {
                var26 = method_7293(arg0);
                if (var26 == 0) {
                    break;
                }
                var4++;
            }
            arg0.field_9512[var3] = var4 & 255;
        }
        const var27 = new Uint8Array(new ArrayBuffer(field_9655));

        for (let var28 = 0; var28 < var7; var28++) {
            var27[var28] = var28;
        }
        for (var3 = 0; var3 < var8; var3++) {
            let var29 = arg0.field_9512[var3];
            const var30 = var27[var29];
            while (var29 > 0) {
                var27[var29] = var27[var29 - 1];
                var29--;
            }
            var27[0] = var30;
            arg0.field_9511[var3] = var30;
        }
        for (var5 = 0; var5 < var7; var5++) {
            var16 = method_7294(5, arg0);
            for (var3 = 0; var3 < var6; var3++) {
                while (true) {
                    var26 = method_7293(arg0);
                    if (var26 == 0) {
                        break;
                    }
                    var26 = method_7293(arg0);
                    if (var26 == 0) {
                        var16++;
                    } else {
                        var16--;
                    }
                }
                arg0.field_9513[var5][var3] = var16;
            }
        }
        for (var5 = 0; var5 < var7; var5++) {
            let var1 = 32;
            let var2 = 0;
            for (var3 = 0; var3 < var6; var3++) {
                if (arg0.field_9513[var5][var3] > var2) {
                    var2 = arg0.field_9513[var5][var3];
                }
                if (arg0.field_9513[var5][var3] < var1) {
                    var1 = arg0.field_9513[var5][var3];
                }
            }
            method_7296(arg0.field_9514[var5], arg0.base[var5], arg0.field_9515[var5], arg0.field_9513[var5], var1, var2, var6);
            arg0.field_9516[var5] = var1;
        }
        var9 = arg0.field_9505 + 1;
        var10 = -1;
        var11 = 0;
        for (var3 = 0; var3 <= 255; var3++) {
            arg0.field_9500[var3] = 0;
        }
        let var31 = field_9649 - 1;
        for (let var32 = 256 / field_9650 - 1; var32 >= 0; var32--) {
            for (let var33 = field_9650 - 1; var33 >= 0; var33--) {
                arg0.field_9509[var31] = (var32 * field_9650 + var33) & 255;
                var31--;
            }
            arg0.field_9510[var32] = var31 + 1;
        }
        var13 = 0;
        if (var11 == 0) {
            var10++;
            var11 = field_9656;
            var20 = arg0.field_9511[var10];
            var21 = arg0.field_9516[var20];
            var22 = arg0.field_9514[var20];
            var24 = arg0.field_9515[var20];
            var23 = arg0.base[var20];
        }
        var11--;
        var17 = var21;
        var18 = method_7294(var17, arg0);
        while (true) {
            if (var18 <= var22![var17]) {
                break;
            }
            var17++;
            var19 = method_7293(arg0);
            var18 = (var18 << 1) | var19;
        }
        var12 = var24![var18 - var23![var17]];
        while (true) {
            if (var12 == var9) {
                break;
            }
            if (var12 == field_9653 || var12 == field_9654) {
                var14 = -1;
                var15 = 1;
                do {
                    if (var12 == field_9653) {
                        var14 = var14 + 1 * var15;
                    } else if (var12 == field_9654) {
                        var14 = var14 + 2 * var15;
                    }

                    var15 = var15 * 2;
                    if (var11 == 0) {
                        var10++;
                        var11 = field_9656;
                        var20 = arg0.field_9511[var10];
                        var21 = arg0.field_9516[var20];
                        var22 = arg0.field_9514[var20];
                        var24 = arg0.field_9515[var20];
                        var23 = arg0.base[var20];
                    }
                    var11--;
                    var17 = var21;
                    var18 = method_7294(var17, arg0);
                    while (true) {
                        if (var18 <= var22![var17]) {
                            break;
                        }
                        var17++;
                        var19 = method_7293(arg0);
                        var18 = (var18 << 1) | var19;
                    }
                    var12 = var24![var18 - var23![var17]];
                } while (var12 == field_9653 || var12 == field_9654);
                var14++;
                var26 = arg0.field_9508[arg0.field_9509[arg0.field_9510[0]] & 255];
                arg0.field_9500[var26 & 255] += var14;
                while (var14 > 0) {
                    arg0.field_9504[var13] = var26 & 255;
                    var13++;
                    var14--;
                }
                continue;
            } else {
                let var34 = var12 - 1;
                if (var34 < field_9650) {
                    const var35 = arg0.field_9510[0];
                    var26 = arg0.field_9509[var35 + var34];
                    while (var34 > 3) {
                        const var36 = var35 + var34;
                        arg0.field_9509[var36] = arg0.field_9509[var36 - 1];
                        arg0.field_9509[var36 - 1] = arg0.field_9509[var36 - 2];
                        arg0.field_9509[var36 - 2] = arg0.field_9509[var36 - 3];
                        arg0.field_9509[var36 - 3] = arg0.field_9509[var36 - 4];
                        var34 -= 4;
                    }
                    while (var34 > 0) {
                        arg0.field_9509[var35 + var34] = arg0.field_9509[var35 + var34 - 1];
                        var34--;
                    }
                    arg0.field_9509[var35] = var26;
                } else {
                    let var37 = Math.floor(var34 / field_9650);
                    const var38 = var34 % field_9650;
                    let var39 = arg0.field_9510[var37] + var38;
                    var26 = arg0.field_9509[var39];
                    while (var39 > arg0.field_9510[var37]) {
                        arg0.field_9509[var39] = arg0.field_9509[var39 - 1];
                        var39--;
                    }
                    arg0.field_9510[var37]++;
                    while (var37 > 0) {
                        arg0.field_9510[var37]--;
                        arg0.field_9509[arg0.field_9510[var37]] = arg0.field_9509[arg0.field_9510[var37 - 1] + field_9650 - 1];
                        var37--;
                    }
                    arg0.field_9510[0]--;
                    arg0.field_9509[arg0.field_9510[0]] = var26;
                    if (arg0.field_9510[0] == 0) {
                        var31 = field_9649 - 1;
                        for (let var40 = 256 / field_9650 - 1; var40 >= 0; var40--) {
                            for (let var41 = field_9650 - 1; var41 >= 0; var41--) {
                                arg0.field_9509[var31] = arg0.field_9509[arg0.field_9510[var40] + var41];
                                var31--;
                            }
                            arg0.field_9510[var40] = var31 + 1;
                        }
                    }
                }
                arg0.field_9500[arg0.field_9508[var26 & 255] & 255]++;
                arg0.field_9504[var13] = arg0.field_9508[var26 & 255] & 255;
                var13++;
                if (var11 == 0) {
                    var10++;
                    var11 = field_9656;
                    var20 = arg0.field_9511[var10];
                    var21 = arg0.field_9516[var20];
                    var22 = arg0.field_9514[var20];
                    var24 = arg0.field_9515[var20];
                    var23 = arg0.base[var20];
                }
                var11--;
                var17 = var21;
                var18 = method_7294(var17, arg0);
                while (true) {
                    if (var18 <= var22![var17]) {
                        break;
                    }
                    var17++;
                    var19 = method_7293(arg0);
                    var18 = (var18 << 1) | var19;
                }
                var12 = var24![var18 - var23![var17]];
                continue;
            }
        }
        arg0.field_9491 = 0;
        arg0.field_9490 = 0;
        arg0.field_9502[0] = 0;
        for (var3 = 1; var3 <= 256; var3++) {
            arg0.field_9502[var3] = arg0.field_9500[var3 - 1];
        }
        for (var3 = 1; var3 <= 256; var3++) {
            arg0.field_9502[var3] += arg0.field_9502[var3 - 1];
        }
        for (var3 = 0; var3 < var13; var3++) {
            var26 = arg0.field_9504[var3] & 255;
            arg0.field_9504[arg0.field_9502[var26 & 255]] |= var3 << 8;
            arg0.field_9502[var26 & 255]++;
        }
        arg0.field_9498 = arg0.field_9504[arg0.field_9497] >> 8;
        arg0.field_9501 = 0;
        arg0.field_9498 = arg0.field_9504[arg0.field_9498];
        arg0.field_9499 = arg0.field_9498 & 255;
        arg0.field_9498 >>= 8;
        arg0.field_9501++;
        arg0.field_9517 = var13;
        method_7291(arg0);
        if (arg0.field_9501 == arg0.field_9517 + 1 && arg0.field_9491 == 0) {
            var25 = true;
        } else {
            var25 = false;
        }
    }
    return;
};

// 783 obf: h.bet.x
const method_7291 = (arg0: {
    // 783 obf: h._gvs
    field_9490: number;
    // 783 obf: h._gvu
    field_9491: number;
    // 783 obf: h._gwh
    field_9501: number;
    // 783 obf: h._gwf
    field_9499: number;
    // 783 obf: h._gwn
    field_9504: Uint32Array;
    // 783 obf: h._gwd
    field_9498: number;
    // 783 obf: h._gvk
    field_9485: Uint8Array | null;
    // 783 obf: h._gvm
    field_9486: number;
    // 783 obf: h._gvo
    field_9487: number;
    // 783 obf: h._gxa
    field_9517: number;
    // 783 obf: h._gvq
    field_9488: number;
    // 783 obf: h._gvr
    field_9489: number;
}): void => {
    let var1: number;
    let var2 = arg0.field_9490;
    let var3 = arg0.field_9491;
    let var4 = arg0.field_9501;
    let var5 = arg0.field_9499;
    const var6 = arg0.field_9504;
    let var7 = arg0.field_9498;
    const var8 = arg0.field_9485;
    let var9 = arg0.field_9486;
    let var10 = arg0.field_9487;
    const var11 = var10;
    const var12 = arg0.field_9517 + 1;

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
    const var13 = arg0.field_9488;
    arg0.field_9488 += var11 - var10;
    if (arg0.field_9488 < var13) {
        arg0.field_9489++;
    }
    arg0.field_9490 = var2;
    arg0.field_9491 = var3;
    arg0.field_9501 = var4;
    arg0.field_9499 = var5;
    arg0.field_9504 = var6;
    arg0.field_9498 = var7;
    arg0.field_9485 = var8;
    arg0.field_9486 = var9;
    arg0.field_9487 = var10;
};

// 783 obf: h.bet.C
const method_7292 = (arg0: {
    // 783 obf: h._gvx
    field_9494: number;
    // 783 obf: h._gvw
    field_9493: number;
    // 783 obf: h._gve
    field_9480: Uint8Array | null;
    // 783 obf: h._gvf
    field_9481: number;
    // 783 obf: h._gvg
    field_9482: number;
    // 783 obf: h._gvh
    field_9483: number;
    // 783 obf: h._gvi
    field_9484: number;
}): number => method_7294(8, arg0);

// 783 obf: h.bet.v
const method_7293 = (arg0: {
    // 783 obf: h._gvx
    field_9494: number;
    // 783 obf: h._gvw
    field_9493: number;
    // 783 obf: h._gve
    field_9480: Uint8Array | null;
    // 783 obf: h._gvf
    field_9481: number;
    // 783 obf: h._gvg
    field_9482: number;
    // 783 obf: h._gvh
    field_9483: number;
    // 783 obf: h._gvi
    field_9484: number;
}): number => method_7294(1, arg0);

// 783 obf: h.bet.m
const method_7294 = (
    arg0: number,
    arg1: {
        // 783 obf: h._gvx
        field_9494: number;
        // 783 obf: h._gvw
        field_9493: number;
        // 783 obf: h._gve
        field_9480: Uint8Array | null;
        // 783 obf: h._gvf
        field_9481: number;
        // 783 obf: h._gvg
        field_9482: number;
        // 783 obf: h._gvh
        field_9483: number;
        // 783 obf: h._gvi
        field_9484: number;
    }
) => {
    while (true) {
        if (arg1.field_9494 >= arg0) {
            const var1 = (arg1.field_9493 >> (arg1.field_9494 - arg0)) & ((1 << arg0) - 1);
            arg1.field_9494 -= arg0;
            return var1;
        }
        arg1.field_9493 = (arg1.field_9493 << 8) | (arg1.field_9480![arg1.field_9481] & 255);
        arg1.field_9494 += 8;
        arg1.field_9481++;
        arg1.field_9482--;
        arg1.field_9483++;
        if (arg1.field_9483 == 0) {
            arg1.field_9484++;
        }
    }
};

// 783 obf: h.bet.j
const method_7295 = (arg0: {
    // 783 obf: h._gwo
    field_9505: number;
    // 783 obf: h._gwp
    field_9506: boolean[];
    // 783 obf: h._gwr
    field_9508: number[];
}): void => {
    arg0.field_9505 = 0;
    for (let var1 = 0; var1 < 256; var1++) {
        if (arg0.field_9506[var1]) {
            arg0.field_9508[arg0.field_9505] = var1 & 255;
            arg0.field_9505++;
        }
    }
};

// 783 obf: h.bet.g
const method_7296 = (arg0: number[], arg1: number[], arg2: number[], arg3: number[], arg4: number, arg5: number, arg6: number): void => {
    let var1 = 0;
    for (let var2 = arg4; var2 <= arg5; var2++) {
        for (let var3 = 0; var3 < arg6; var3++) {
            if (arg3[var3] == var2) {
                arg2[var1] = var3;
                var1++;
            }
        }
    }
    for (let var2 = 0; var2 < field_9652; var2++) {
        arg1[var2] = 0;
    }
    for (let var2 = 0; var2 < arg6; var2++) {
        arg1[arg3[var2] + 1]++;
    }
    for (let var2 = 1; var2 < field_9652; var2++) {
        arg1[var2] += arg1[var2 - 1];
    }
    for (let var2 = 0; var2 < field_9652; var2++) {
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
