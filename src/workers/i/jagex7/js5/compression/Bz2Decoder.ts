import { Bz2State } from './Bz2State';

// 780 obf: i.bet.c
let method_7262: (arg0: {
    // 780 obf: i._gvy
    field_9466: number;
    // 780 obf: i._gwn
    field_9475: Uint32Array;
    // 780 obf: i._gwa
    field_9467: number;
    // 780 obf: i._gvv
    field_9463: boolean;
    // 780 obf: i._gwb
    field_9468: number;
    // 780 obf: i._gwq
    field_9478: boolean[];
    // 780 obf: i._gwp
    field_9477: boolean[];
    // 780 obf: i._gwo
    field_9476: number;
    // 780 obf: i._gwv
    field_9483: number[];
    // 780 obf: i._gwu
    field_9482: number[];
    // 780 obf: i._eod
    field_9484: number[][];
    // 780 obf: i._gww
    field_9485: number[][];
    // 780 obf: i._cjb
    base: number[][];
    // 780 obf: i._gwx
    field_9486: number[][];
    // 780 obf: i._gwz
    field_9487: number[];
    // 780 obf: i._gwg
    field_9471: number[];
    // 780 obf: i._gws
    field_9480: number[];
    // 780 obf: i._gwt
    field_9481: number[];
    // 780 obf: i._gwr
    field_9479: number[];
    // 780 obf: i._gvu
    field_9462: number;
    // 780 obf: i._gvs
    field_9461: number;
    // 780 obf: i._gwj
    field_9473: number[];
    // 780 obf: i._gwd
    field_9469: number;
    // 780 obf: i._gwh
    field_9472: number;
    // 780 obf: i._gwf
    field_9470: number;
    // 780 obf: i._gxa
    field_9488: number;
    // 780 obf: i._gvk
    field_9456: Uint8Array | null;
    // 780 obf: i._gvm
    field_9457: number;
    // 780 obf: i._gvo
    field_9458: number;
    // 780 obf: i._gvq
    field_9459: number;
    // 780 obf: i._gvr
    field_9460: number;
    // 780 obf: i._gvx
    field_9465: number;
    // 780 obf: i._gvw
    field_9464: number;
    // 780 obf: i._gve
    field_9451: Uint8Array | null;
    // 780 obf: i._gvf
    field_9452: number;
    // 780 obf: i._gvg
    field_9453: number;
    // 780 obf: i._gvh
    field_9454: number;
    // 780 obf: i._gvi
    field_9455: number;
}) => void;

// 780 obf: i.bet.z
const field_9616 = 1;
// 780 obf: i.bet.k
const field_9617 = 2;
// 780 obf: i.bet.q
const field_9618 = 10;
// 780 obf: i.bet.s
const field_9619 = 14;
// 780 obf: i.bet.D
const field_9620 = 0;
// 780 obf: i.bet.t
const field_9621 = 4;
// 780 obf: i.bet.i
const field_9622 = 4096;
// 780 obf: i.bet.b
const field_9623 = 16;
// 780 obf: i.bet.A
const field_9624 = 258;
// 780 obf: i.bet.o
const field_9625 = 23;
// 780 obf: i.bet.h
const field_9626 = 0;
// 780 obf: i.bet.e
const field_9627 = 1;
// 780 obf: i.bet.y
const field_9628 = 6;
// 780 obf: i.bet.r
const field_9629 = 50;
// 780 obf: i.bet.d
const field_9630 = 4;
// 780 obf: i.bet.B
const field_9631 = 2 + 9e5 / field_9629;
// 780 obf: i.bet.a
const field_9632 = new Bz2State();
// 780 obf: i.bet.u
// 780 obf: i.bet
export class Bz2Decoder {
    private constructor() {}

    // 780 obf: i.bet.n
    // 780 obf: i.bet._ecm
    static decompress(arg0: ArrayBuffer, arg1: number, arg2: ArrayBuffer, arg3: number, arg4: number): number {
        (field_9632.field_9451 as Uint8Array<ArrayBuffer> | null) = new Uint8Array(arg2);
        field_9632.field_9452 = arg4;
        (field_9632.field_9456 as Uint8Array<ArrayBuffer> | null) = new Uint8Array(arg0);
        field_9632.field_9457 = 0;
        (field_9632.field_9453 as number | null) = arg3;
        (field_9632.field_9458 as number | null) = arg1;
        (field_9632.field_9465 as number | null) = 0;
        (field_9632.field_9464 as number | null) = 0;
        (field_9632.field_9454 as number | null) = 0;
        (field_9632.field_9455 as number | null) = 0;
        (field_9632.field_9459 as number | null) = 0;
        (field_9632.field_9460 as number | null) = 0;
        (field_9632.field_9467 as number | null) = 0;
        (method_7262 as ((arg0: typeof field_9632) => void) & typeof method_7262)(field_9632);
        arg1 -= field_9632.field_9458!;
        field_9632.field_9451 = null;
        field_9632.field_9456 = null;
        return arg1;
    }
}

// 780 obf: i.bet.c
method_7262 = (arg0) => {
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
    arg0.field_9466 = 1;
    if (arg0.field_9475 === null) {
        arg0.field_9475 = new Uint32Array(new ArrayBuffer(arg0.field_9466 * 1e5 * 4));
    }
    let var25 = true;
    while (var25) {
        let var26 = method_7265(arg0);
        if (var26 == 23) {
            return;
        }
        var26 = method_7265(arg0);
        var26 = method_7265(arg0);
        var26 = method_7265(arg0);
        var26 = method_7265(arg0);
        var26 = method_7265(arg0);
        arg0.field_9467++;
        var26 = method_7265(arg0);
        var26 = method_7265(arg0);
        var26 = method_7265(arg0);
        var26 = method_7265(arg0);
        var26 = method_7266(arg0);
        if (var26 != 0) {
            arg0.field_9463 = true;
        } else {
            arg0.field_9463 = false;
        }
        arg0.field_9468 = 0;
        var26 = method_7265(arg0);
        arg0.field_9468 = (arg0.field_9468 << 8) | (var26 & 255);
        var26 = method_7265(arg0);
        arg0.field_9468 = (arg0.field_9468 << 8) | (var26 & 255);
        var26 = method_7265(arg0);
        arg0.field_9468 = (arg0.field_9468 << 8) | (var26 & 255);
        for (var3 = 0; var3 < 16; var3++) {
            var26 = method_7266(arg0);
            if (var26 == 1) {
                arg0.field_9478[var3] = true;
            } else {
                arg0.field_9478[var3] = false;
            }
        }
        for (var3 = 0; var3 < 256; var3++) {
            arg0.field_9477[var3] = false;
        }
        for (var3 = 0; var3 < 16; var3++) {
            if (arg0.field_9478[var3]) {
                for (var4 = 0; var4 < 16; var4++) {
                    var26 = method_7266(arg0);
                    if (var26 == 1) {
                        arg0.field_9477[var3 * 16 + var4] = true;
                    }
                }
            }
        }
        method_7268(arg0);
        var6 = arg0.field_9476 + 2;
        var7 = method_7267(3, arg0);
        var8 = method_7267(15, arg0);
        for (var3 = 0; var3 < var8; var3++) {
            var4 = 0;
            while (true) {
                var26 = method_7266(arg0);
                if (var26 == 0) {
                    break;
                }
                var4++;
            }
            arg0.field_9483[var3] = var4 & 255;
        }
        const var27 = new Uint8Array(new ArrayBuffer(field_9628));

        for (let var28 = 0; var28 < var7; var28++) {
            var27[var28] = var28;
        }
        for (var3 = 0; var3 < var8; var3++) {
            let var29 = arg0.field_9483[var3];
            const var30 = var27[var29];
            while (var29 > 0) {
                var27[var29] = var27[var29 - 1];
                var29--;
            }
            var27[0] = var30;
            arg0.field_9482[var3] = var30;
        }
        for (var5 = 0; var5 < var7; var5++) {
            var16 = method_7267(5, arg0);
            for (var3 = 0; var3 < var6; var3++) {
                while (true) {
                    var26 = method_7266(arg0);
                    if (var26 == 0) {
                        break;
                    }
                    var26 = method_7266(arg0);
                    if (var26 == 0) {
                        var16++;
                    } else {
                        var16--;
                    }
                }
                arg0.field_9484[var5][var3] = var16;
            }
        }
        for (var5 = 0; var5 < var7; var5++) {
            let var1 = 32;
            let var2 = 0;
            for (var3 = 0; var3 < var6; var3++) {
                if (arg0.field_9484[var5][var3] > var2) {
                    var2 = arg0.field_9484[var5][var3];
                }
                if (arg0.field_9484[var5][var3] < var1) {
                    var1 = arg0.field_9484[var5][var3];
                }
            }
            method_7269(arg0.field_9485[var5], arg0.base[var5], arg0.field_9486[var5], arg0.field_9484[var5], var1, var2, var6);
            arg0.field_9487[var5] = var1;
        }
        var9 = arg0.field_9476 + 1;
        var10 = -1;
        var11 = 0;
        for (var3 = 0; var3 <= 255; var3++) {
            arg0.field_9471[var3] = 0;
        }
        let var31 = field_9622 - 1;
        for (let var32 = 256 / field_9623 - 1; var32 >= 0; var32--) {
            for (let var33 = field_9623 - 1; var33 >= 0; var33--) {
                arg0.field_9480[var31] = (var32 * field_9623 + var33) & 255;
                var31--;
            }
            arg0.field_9481[var32] = var31 + 1;
        }
        var13 = 0;
        if (var11 == 0) {
            var10++;
            var11 = field_9629;
            var20 = arg0.field_9482[var10];
            var21 = arg0.field_9487[var20];
            var22 = arg0.field_9485[var20];
            var24 = arg0.field_9486[var20];
            var23 = arg0.base[var20];
        }
        var11--;
        var17 = var21;
        var18 = method_7267(var17, arg0);
        while (true) {
            if (var18 <= var22![var17]) {
                break;
            }
            var17++;
            var19 = method_7266(arg0);
            var18 = (var18 << 1) | var19;
        }
        var12 = var24![var18 - var23![var17]];
        while (true) {
            if (var12 == var9) {
                break;
            }
            if (var12 == field_9626 || var12 == field_9627) {
                var14 = -1;
                var15 = 1;
                do {
                    if (var12 == field_9626) {
                        var14 = var14 + 1 * var15;
                    } else if (var12 == field_9627) {
                        var14 = var14 + 2 * var15;
                    }

                    var15 = var15 * 2;
                    if (var11 == 0) {
                        var10++;
                        var11 = field_9629;
                        var20 = arg0.field_9482[var10];
                        var21 = arg0.field_9487[var20];
                        var22 = arg0.field_9485[var20];
                        var24 = arg0.field_9486[var20];
                        var23 = arg0.base[var20];
                    }
                    var11--;
                    var17 = var21;
                    var18 = method_7267(var17, arg0);
                    while (true) {
                        if (var18 <= var22![var17]) {
                            break;
                        }
                        var17++;
                        var19 = method_7266(arg0);
                        var18 = (var18 << 1) | var19;
                    }
                    var12 = var24![var18 - var23![var17]];
                } while (var12 == field_9626 || var12 == field_9627);
                var14++;
                var26 = arg0.field_9479[arg0.field_9480[arg0.field_9481[0]] & 255];
                arg0.field_9471[var26 & 255] += var14;
                while (var14 > 0) {
                    arg0.field_9475[var13] = var26 & 255;
                    var13++;
                    var14--;
                }
                continue;
            } else {
                let var34 = var12 - 1;
                if (var34 < field_9623) {
                    const var35 = arg0.field_9481[0];
                    var26 = arg0.field_9480[var35 + var34];
                    while (var34 > 3) {
                        const var36 = var35 + var34;
                        arg0.field_9480[var36] = arg0.field_9480[var36 - 1];
                        arg0.field_9480[var36 - 1] = arg0.field_9480[var36 - 2];
                        arg0.field_9480[var36 - 2] = arg0.field_9480[var36 - 3];
                        arg0.field_9480[var36 - 3] = arg0.field_9480[var36 - 4];
                        var34 -= 4;
                    }
                    while (var34 > 0) {
                        arg0.field_9480[var35 + var34] = arg0.field_9480[var35 + var34 - 1];
                        var34--;
                    }
                    arg0.field_9480[var35] = var26;
                } else {
                    let var37 = Math.floor(var34 / field_9623);
                    const var38 = var34 % field_9623;
                    let var39 = arg0.field_9481[var37] + var38;
                    var26 = arg0.field_9480[var39];
                    while (var39 > arg0.field_9481[var37]) {
                        arg0.field_9480[var39] = arg0.field_9480[var39 - 1];
                        var39--;
                    }
                    arg0.field_9481[var37]++;
                    while (var37 > 0) {
                        arg0.field_9481[var37]--;
                        arg0.field_9480[arg0.field_9481[var37]] = arg0.field_9480[arg0.field_9481[var37 - 1] + field_9623 - 1];
                        var37--;
                    }
                    arg0.field_9481[0]--;
                    arg0.field_9480[arg0.field_9481[0]] = var26;
                    if (arg0.field_9481[0] == 0) {
                        var31 = field_9622 - 1;
                        for (let var40 = 256 / field_9623 - 1; var40 >= 0; var40--) {
                            for (let var41 = field_9623 - 1; var41 >= 0; var41--) {
                                arg0.field_9480[var31] = arg0.field_9480[arg0.field_9481[var40] + var41];
                                var31--;
                            }
                            arg0.field_9481[var40] = var31 + 1;
                        }
                    }
                }
                arg0.field_9471[arg0.field_9479[var26 & 255] & 255]++;
                arg0.field_9475[var13] = arg0.field_9479[var26 & 255] & 255;
                var13++;
                if (var11 == 0) {
                    var10++;
                    var11 = field_9629;
                    var20 = arg0.field_9482[var10];
                    var21 = arg0.field_9487[var20];
                    var22 = arg0.field_9485[var20];
                    var24 = arg0.field_9486[var20];
                    var23 = arg0.base[var20];
                }
                var11--;
                var17 = var21;
                var18 = method_7267(var17, arg0);
                while (true) {
                    if (var18 <= var22![var17]) {
                        break;
                    }
                    var17++;
                    var19 = method_7266(arg0);
                    var18 = (var18 << 1) | var19;
                }
                var12 = var24![var18 - var23![var17]];
                continue;
            }
        }
        arg0.field_9462 = 0;
        arg0.field_9461 = 0;
        arg0.field_9473[0] = 0;
        for (var3 = 1; var3 <= 256; var3++) {
            arg0.field_9473[var3] = arg0.field_9471[var3 - 1];
        }
        for (var3 = 1; var3 <= 256; var3++) {
            arg0.field_9473[var3] += arg0.field_9473[var3 - 1];
        }
        for (var3 = 0; var3 < var13; var3++) {
            var26 = arg0.field_9475[var3] & 255;
            arg0.field_9475[arg0.field_9473[var26 & 255]] |= var3 << 8;
            arg0.field_9473[var26 & 255]++;
        }
        arg0.field_9469 = arg0.field_9475[arg0.field_9468] >> 8;
        arg0.field_9472 = 0;
        arg0.field_9469 = arg0.field_9475[arg0.field_9469];
        arg0.field_9470 = arg0.field_9469 & 255;
        arg0.field_9469 >>= 8;
        arg0.field_9472++;
        arg0.field_9488 = var13;
        method_7264(arg0);
        if (arg0.field_9472 == arg0.field_9488 + 1 && arg0.field_9462 == 0) {
            var25 = true;
        } else {
            var25 = false;
        }
    }
    return;
};

// 780 obf: i.bet.x
const method_7264 = (arg0: {
    // 780 obf: i._gvs
    field_9461: number;
    // 780 obf: i._gvu
    field_9462: number;
    // 780 obf: i._gwh
    field_9472: number;
    // 780 obf: i._gwf
    field_9470: number;
    // 780 obf: i._gwn
    field_9475: Uint32Array;
    // 780 obf: i._gwd
    field_9469: number;
    // 780 obf: i._gvk
    field_9456: Uint8Array | null;
    // 780 obf: i._gvm
    field_9457: number;
    // 780 obf: i._gvo
    field_9458: number;
    // 780 obf: i._gxa
    field_9488: number;
    // 780 obf: i._gvq
    field_9459: number;
    // 780 obf: i._gvr
    field_9460: number;
}): void => {
    let var1: number;
    let var2 = arg0.field_9461;
    let var3 = arg0.field_9462;
    let var4 = arg0.field_9472;
    let var5 = arg0.field_9470;
    const var6 = arg0.field_9475;
    let var7 = arg0.field_9469;
    const var8 = arg0.field_9456;
    let var9 = arg0.field_9457;
    let var10 = arg0.field_9458;
    const var11 = var10;
    const var12 = arg0.field_9488 + 1;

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
    const var13 = arg0.field_9459;
    arg0.field_9459 += var11 - var10;
    if (arg0.field_9459 < var13) {
        arg0.field_9460++;
    }
    arg0.field_9461 = var2;
    arg0.field_9462 = var3;
    arg0.field_9472 = var4;
    arg0.field_9470 = var5;
    arg0.field_9475 = var6;
    arg0.field_9469 = var7;
    arg0.field_9456 = var8;
    arg0.field_9457 = var9;
    arg0.field_9458 = var10;
};

// 780 obf: i.bet.C
const method_7265 = (arg0: {
    // 780 obf: i._gvx
    field_9465: number;
    // 780 obf: i._gvw
    field_9464: number;
    // 780 obf: i._gve
    field_9451: Uint8Array | null;
    // 780 obf: i._gvf
    field_9452: number;
    // 780 obf: i._gvg
    field_9453: number;
    // 780 obf: i._gvh
    field_9454: number;
    // 780 obf: i._gvi
    field_9455: number;
}): number => method_7267(8, arg0);

// 780 obf: i.bet.v
const method_7266 = (arg0: {
    // 780 obf: i._gvx
    field_9465: number;
    // 780 obf: i._gvw
    field_9464: number;
    // 780 obf: i._gve
    field_9451: Uint8Array | null;
    // 780 obf: i._gvf
    field_9452: number;
    // 780 obf: i._gvg
    field_9453: number;
    // 780 obf: i._gvh
    field_9454: number;
    // 780 obf: i._gvi
    field_9455: number;
}): number => method_7267(1, arg0);

// 780 obf: i.bet.m
const method_7267 = (
    arg0: number,
    arg1: {
        // 780 obf: i._gvx
        field_9465: number;
        // 780 obf: i._gvw
        field_9464: number;
        // 780 obf: i._gve
        field_9451: Uint8Array | null;
        // 780 obf: i._gvf
        field_9452: number;
        // 780 obf: i._gvg
        field_9453: number;
        // 780 obf: i._gvh
        field_9454: number;
        // 780 obf: i._gvi
        field_9455: number;
    }
) => {
    while (true) {
        if (arg1.field_9465 >= arg0) {
            const var1 = (arg1.field_9464 >> (arg1.field_9465 - arg0)) & ((1 << arg0) - 1);
            arg1.field_9465 -= arg0;
            return var1;
        }
        arg1.field_9464 = (arg1.field_9464 << 8) | (arg1.field_9451![arg1.field_9452] & 255);
        arg1.field_9465 += 8;
        arg1.field_9452++;
        arg1.field_9453--;
        arg1.field_9454++;
        if (arg1.field_9454 == 0) {
            arg1.field_9455++;
        }
    }
};

// 780 obf: i.bet.j
const method_7268 = (arg0: {
    // 780 obf: i._gwo
    field_9476: number;
    // 780 obf: i._gwp
    field_9477: boolean[];
    // 780 obf: i._gwr
    field_9479: number[];
}): void => {
    arg0.field_9476 = 0;
    for (let var1 = 0; var1 < 256; var1++) {
        if (arg0.field_9477[var1]) {
            arg0.field_9479[arg0.field_9476] = var1 & 255;
            arg0.field_9476++;
        }
    }
};

// 780 obf: i.bet.g
const method_7269 = (arg0: number[], arg1: number[], arg2: number[], arg3: number[], arg4: number, arg5: number, arg6: number): void => {
    let var1 = 0;
    for (let var2 = arg4; var2 <= arg5; var2++) {
        for (let var3 = 0; var3 < arg6; var3++) {
            if (arg3[var3] == var2) {
                arg2[var1] = var3;
                var1++;
            }
        }
    }
    for (let var2 = 0; var2 < field_9625; var2++) {
        arg1[var2] = 0;
    }
    for (let var2 = 0; var2 < arg6; var2++) {
        arg1[arg3[var2] + 1]++;
    }
    for (let var2 = 1; var2 < field_9625; var2++) {
        arg1[var2] += arg1[var2 - 1];
    }
    for (let var2 = 0; var2 < field_9625; var2++) {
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
