import { Bz2State } from './Bz2State';

// 789 obf: g.bet.c
let method_7373: (arg0: {
    // 789 obf: g._gvy
    field_9606: number;
    // 789 obf: g._gwn
    field_9615: Uint32Array;
    // 789 obf: g._gwa
    field_9607: number;
    // 789 obf: g._gvv
    field_9603: boolean;
    // 789 obf: g._gwb
    field_9608: number;
    // 789 obf: g._gwq
    field_9618: boolean[];
    // 789 obf: g._gwp
    field_9617: boolean[];
    // 789 obf: g._gwo
    field_9616: number;
    // 789 obf: g._gwv
    field_9623: number[];
    // 789 obf: g._gwu
    field_9622: number[];
    // 789 obf: g._eod
    field_9624: number[][];
    // 789 obf: g._gww
    field_9625: number[][];
    // 789 obf: g._cjb
    base: number[][];
    // 789 obf: g._gwx
    field_9626: number[][];
    // 789 obf: g._gwz
    field_9627: number[];
    // 789 obf: g._gwg
    field_9611: number[];
    // 789 obf: g._gws
    field_9620: number[];
    // 789 obf: g._gwt
    field_9621: number[];
    // 789 obf: g._gwr
    field_9619: number[];
    // 789 obf: g._gvu
    field_9602: number;
    // 789 obf: g._gvs
    field_9601: number;
    // 789 obf: g._gwj
    field_9613: number[];
    // 789 obf: g._gwd
    field_9609: number;
    // 789 obf: g._gwh
    field_9612: number;
    // 789 obf: g._gwf
    field_9610: number;
    // 789 obf: g._gxa
    field_9628: number;
    // 789 obf: g._gvk
    field_9596: Uint8Array | null;
    // 789 obf: g._gvm
    field_9597: number;
    // 789 obf: g._gvo
    field_9598: number;
    // 789 obf: g._gvq
    field_9599: number;
    // 789 obf: g._gvr
    field_9600: number;
    // 789 obf: g._gvx
    field_9605: number;
    // 789 obf: g._gvw
    field_9604: number;
    // 789 obf: g._gve
    field_9591: Uint8Array | null;
    // 789 obf: g._gvf
    field_9592: number;
    // 789 obf: g._gvg
    field_9593: number;
    // 789 obf: g._gvh
    field_9594: number;
    // 789 obf: g._gvi
    field_9595: number;
}) => void;

// 789 obf: g.bet.z
const field_9756 = 1;
// 789 obf: g.bet.k
const field_9757 = 2;
// 789 obf: g.bet.q
const field_9758 = 10;
// 789 obf: g.bet.s
const field_9759 = 14;
// 789 obf: g.bet.D
const field_9760 = 0;
// 789 obf: g.bet.t
const field_9761 = 4;
// 789 obf: g.bet.i
const field_9762 = 4096;
// 789 obf: g.bet.b
const field_9763 = 16;
// 789 obf: g.bet.A
const field_9764 = 258;
// 789 obf: g.bet.o
const field_9765 = 23;
// 789 obf: g.bet.h
const field_9766 = 0;
// 789 obf: g.bet.e
const field_9767 = 1;
// 789 obf: g.bet.y
const field_9768 = 6;
// 789 obf: g.bet.r
const field_9769 = 50;
// 789 obf: g.bet.d
const field_9770 = 4;
// 789 obf: g.bet.B
const field_9771 = 2 + 9e5 / field_9769;
// 789 obf: g.bet.a
const field_9772 = new Bz2State();
// 789 obf: g.bet.u
// 789 obf: g.bet
export class Bz2Decoder {
    private constructor() {}

    // 789 obf: g.bet.n
    // 789 obf: g.bet._ecm
    static decompress(arg0: ArrayBuffer, arg1: number, arg2: ArrayBuffer, arg3: number, arg4: number): number {
        (field_9772.field_9591 as Uint8Array<ArrayBuffer> | null) = new Uint8Array(arg2);
        field_9772.field_9592 = arg4;
        (field_9772.field_9596 as Uint8Array<ArrayBuffer> | null) = new Uint8Array(arg0);
        field_9772.field_9597 = 0;
        (field_9772.field_9593 as number | null) = arg3;
        (field_9772.field_9598 as number | null) = arg1;
        (field_9772.field_9605 as number | null) = 0;
        (field_9772.field_9604 as number | null) = 0;
        (field_9772.field_9594 as number | null) = 0;
        (field_9772.field_9595 as number | null) = 0;
        (field_9772.field_9599 as number | null) = 0;
        (field_9772.field_9600 as number | null) = 0;
        (field_9772.field_9607 as number | null) = 0;
        (method_7373 as ((arg0: typeof field_9772) => void) & typeof method_7373)(field_9772);
        arg1 -= field_9772.field_9598!;
        field_9772.field_9591 = null;
        field_9772.field_9596 = null;
        return arg1;
    }
}

// 789 obf: g.bet.c
method_7373 = (arg0) => {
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
    arg0.field_9606 = 1;
    if (arg0.field_9615 === null) {
        arg0.field_9615 = new Uint32Array(new ArrayBuffer(arg0.field_9606 * 1e5 * 4));
    }
    let var25 = true;
    while (var25) {
        let var26 = method_7376(arg0);
        if (var26 == 23) {
            return;
        }
        var26 = method_7376(arg0);
        var26 = method_7376(arg0);
        var26 = method_7376(arg0);
        var26 = method_7376(arg0);
        var26 = method_7376(arg0);
        arg0.field_9607++;
        var26 = method_7376(arg0);
        var26 = method_7376(arg0);
        var26 = method_7376(arg0);
        var26 = method_7376(arg0);
        var26 = method_7377(arg0);
        if (var26 != 0) {
            arg0.field_9603 = true;
        } else {
            arg0.field_9603 = false;
        }
        arg0.field_9608 = 0;
        var26 = method_7376(arg0);
        arg0.field_9608 = (arg0.field_9608 << 8) | (var26 & 255);
        var26 = method_7376(arg0);
        arg0.field_9608 = (arg0.field_9608 << 8) | (var26 & 255);
        var26 = method_7376(arg0);
        arg0.field_9608 = (arg0.field_9608 << 8) | (var26 & 255);
        for (var3 = 0; var3 < 16; var3++) {
            var26 = method_7377(arg0);
            if (var26 == 1) {
                arg0.field_9618[var3] = true;
            } else {
                arg0.field_9618[var3] = false;
            }
        }
        for (var3 = 0; var3 < 256; var3++) {
            arg0.field_9617[var3] = false;
        }
        for (var3 = 0; var3 < 16; var3++) {
            if (arg0.field_9618[var3]) {
                for (var4 = 0; var4 < 16; var4++) {
                    var26 = method_7377(arg0);
                    if (var26 == 1) {
                        arg0.field_9617[var3 * 16 + var4] = true;
                    }
                }
            }
        }
        method_7379(arg0);
        var6 = arg0.field_9616 + 2;
        var7 = method_7378(3, arg0);
        var8 = method_7378(15, arg0);
        for (var3 = 0; var3 < var8; var3++) {
            var4 = 0;
            while (true) {
                var26 = method_7377(arg0);
                if (var26 == 0) {
                    break;
                }
                var4++;
            }
            arg0.field_9623[var3] = var4 & 255;
        }
        const var27 = new Uint8Array(new ArrayBuffer(field_9768));

        for (let var28 = 0; var28 < var7; var28++) {
            var27[var28] = var28;
        }
        for (var3 = 0; var3 < var8; var3++) {
            let var29 = arg0.field_9623[var3];
            const var30 = var27[var29];
            while (var29 > 0) {
                var27[var29] = var27[var29 - 1];
                var29--;
            }
            var27[0] = var30;
            arg0.field_9622[var3] = var30;
        }
        for (var5 = 0; var5 < var7; var5++) {
            var16 = method_7378(5, arg0);
            for (var3 = 0; var3 < var6; var3++) {
                while (true) {
                    var26 = method_7377(arg0);
                    if (var26 == 0) {
                        break;
                    }
                    var26 = method_7377(arg0);
                    if (var26 == 0) {
                        var16++;
                    } else {
                        var16--;
                    }
                }
                arg0.field_9624[var5][var3] = var16;
            }
        }
        for (var5 = 0; var5 < var7; var5++) {
            let var1 = 32;
            let var2 = 0;
            for (var3 = 0; var3 < var6; var3++) {
                if (arg0.field_9624[var5][var3] > var2) {
                    var2 = arg0.field_9624[var5][var3];
                }
                if (arg0.field_9624[var5][var3] < var1) {
                    var1 = arg0.field_9624[var5][var3];
                }
            }
            method_7380(arg0.field_9625[var5], arg0.base[var5], arg0.field_9626[var5], arg0.field_9624[var5], var1, var2, var6);
            arg0.field_9627[var5] = var1;
        }
        var9 = arg0.field_9616 + 1;
        var10 = -1;
        var11 = 0;
        for (var3 = 0; var3 <= 255; var3++) {
            arg0.field_9611[var3] = 0;
        }
        let var31 = field_9762 - 1;
        for (let var32 = 256 / field_9763 - 1; var32 >= 0; var32--) {
            for (let var33 = field_9763 - 1; var33 >= 0; var33--) {
                arg0.field_9620[var31] = (var32 * field_9763 + var33) & 255;
                var31--;
            }
            arg0.field_9621[var32] = var31 + 1;
        }
        var13 = 0;
        if (var11 == 0) {
            var10++;
            var11 = field_9769;
            var20 = arg0.field_9622[var10];
            var21 = arg0.field_9627[var20];
            var22 = arg0.field_9625[var20];
            var24 = arg0.field_9626[var20];
            var23 = arg0.base[var20];
        }
        var11--;
        var17 = var21;
        var18 = method_7378(var17, arg0);
        while (true) {
            if (var18 <= var22![var17]) {
                break;
            }
            var17++;
            var19 = method_7377(arg0);
            var18 = (var18 << 1) | var19;
        }
        var12 = var24![var18 - var23![var17]];
        while (true) {
            if (var12 == var9) {
                break;
            }
            if (var12 == field_9766 || var12 == field_9767) {
                var14 = -1;
                var15 = 1;
                do {
                    if (var12 == field_9766) {
                        var14 = var14 + 1 * var15;
                    } else if (var12 == field_9767) {
                        var14 = var14 + 2 * var15;
                    }

                    var15 = var15 * 2;
                    if (var11 == 0) {
                        var10++;
                        var11 = field_9769;
                        var20 = arg0.field_9622[var10];
                        var21 = arg0.field_9627[var20];
                        var22 = arg0.field_9625[var20];
                        var24 = arg0.field_9626[var20];
                        var23 = arg0.base[var20];
                    }
                    var11--;
                    var17 = var21;
                    var18 = method_7378(var17, arg0);
                    while (true) {
                        if (var18 <= var22![var17]) {
                            break;
                        }
                        var17++;
                        var19 = method_7377(arg0);
                        var18 = (var18 << 1) | var19;
                    }
                    var12 = var24![var18 - var23![var17]];
                } while (var12 == field_9766 || var12 == field_9767);
                var14++;
                var26 = arg0.field_9619[arg0.field_9620[arg0.field_9621[0]] & 255];
                arg0.field_9611[var26 & 255] += var14;
                while (var14 > 0) {
                    arg0.field_9615[var13] = var26 & 255;
                    var13++;
                    var14--;
                }
                continue;
            } else {
                let var34 = var12 - 1;
                if (var34 < field_9763) {
                    const var35 = arg0.field_9621[0];
                    var26 = arg0.field_9620[var35 + var34];
                    while (var34 > 3) {
                        const var36 = var35 + var34;
                        arg0.field_9620[var36] = arg0.field_9620[var36 - 1];
                        arg0.field_9620[var36 - 1] = arg0.field_9620[var36 - 2];
                        arg0.field_9620[var36 - 2] = arg0.field_9620[var36 - 3];
                        arg0.field_9620[var36 - 3] = arg0.field_9620[var36 - 4];
                        var34 -= 4;
                    }
                    while (var34 > 0) {
                        arg0.field_9620[var35 + var34] = arg0.field_9620[var35 + var34 - 1];
                        var34--;
                    }
                    arg0.field_9620[var35] = var26;
                } else {
                    let var37 = Math.floor(var34 / field_9763);
                    const var38 = var34 % field_9763;
                    let var39 = arg0.field_9621[var37] + var38;
                    var26 = arg0.field_9620[var39];
                    while (var39 > arg0.field_9621[var37]) {
                        arg0.field_9620[var39] = arg0.field_9620[var39 - 1];
                        var39--;
                    }
                    arg0.field_9621[var37]++;
                    while (var37 > 0) {
                        arg0.field_9621[var37]--;
                        arg0.field_9620[arg0.field_9621[var37]] = arg0.field_9620[arg0.field_9621[var37 - 1] + field_9763 - 1];
                        var37--;
                    }
                    arg0.field_9621[0]--;
                    arg0.field_9620[arg0.field_9621[0]] = var26;
                    if (arg0.field_9621[0] == 0) {
                        var31 = field_9762 - 1;
                        for (let var40 = 256 / field_9763 - 1; var40 >= 0; var40--) {
                            for (let var41 = field_9763 - 1; var41 >= 0; var41--) {
                                arg0.field_9620[var31] = arg0.field_9620[arg0.field_9621[var40] + var41];
                                var31--;
                            }
                            arg0.field_9621[var40] = var31 + 1;
                        }
                    }
                }
                arg0.field_9611[arg0.field_9619[var26 & 255] & 255]++;
                arg0.field_9615[var13] = arg0.field_9619[var26 & 255] & 255;
                var13++;
                if (var11 == 0) {
                    var10++;
                    var11 = field_9769;
                    var20 = arg0.field_9622[var10];
                    var21 = arg0.field_9627[var20];
                    var22 = arg0.field_9625[var20];
                    var24 = arg0.field_9626[var20];
                    var23 = arg0.base[var20];
                }
                var11--;
                var17 = var21;
                var18 = method_7378(var17, arg0);
                while (true) {
                    if (var18 <= var22![var17]) {
                        break;
                    }
                    var17++;
                    var19 = method_7377(arg0);
                    var18 = (var18 << 1) | var19;
                }
                var12 = var24![var18 - var23![var17]];
                continue;
            }
        }
        arg0.field_9602 = 0;
        arg0.field_9601 = 0;
        arg0.field_9613[0] = 0;
        for (var3 = 1; var3 <= 256; var3++) {
            arg0.field_9613[var3] = arg0.field_9611[var3 - 1];
        }
        for (var3 = 1; var3 <= 256; var3++) {
            arg0.field_9613[var3] += arg0.field_9613[var3 - 1];
        }
        for (var3 = 0; var3 < var13; var3++) {
            var26 = arg0.field_9615[var3] & 255;
            arg0.field_9615[arg0.field_9613[var26 & 255]] |= var3 << 8;
            arg0.field_9613[var26 & 255]++;
        }
        arg0.field_9609 = arg0.field_9615[arg0.field_9608] >> 8;
        arg0.field_9612 = 0;
        arg0.field_9609 = arg0.field_9615[arg0.field_9609];
        arg0.field_9610 = arg0.field_9609 & 255;
        arg0.field_9609 >>= 8;
        arg0.field_9612++;
        arg0.field_9628 = var13;
        method_7375(arg0);
        if (arg0.field_9612 == arg0.field_9628 + 1 && arg0.field_9602 == 0) {
            var25 = true;
        } else {
            var25 = false;
        }
    }
    return;
};

// 789 obf: g.bet.x
const method_7375 = (arg0: {
    // 789 obf: g._gvs
    field_9601: number;
    // 789 obf: g._gvu
    field_9602: number;
    // 789 obf: g._gwh
    field_9612: number;
    // 789 obf: g._gwf
    field_9610: number;
    // 789 obf: g._gwn
    field_9615: Uint32Array;
    // 789 obf: g._gwd
    field_9609: number;
    // 789 obf: g._gvk
    field_9596: Uint8Array | null;
    // 789 obf: g._gvm
    field_9597: number;
    // 789 obf: g._gvo
    field_9598: number;
    // 789 obf: g._gxa
    field_9628: number;
    // 789 obf: g._gvq
    field_9599: number;
    // 789 obf: g._gvr
    field_9600: number;
}): void => {
    let var1: number;
    let var2 = arg0.field_9601;
    let var3 = arg0.field_9602;
    let var4 = arg0.field_9612;
    let var5 = arg0.field_9610;
    const var6 = arg0.field_9615;
    let var7 = arg0.field_9609;
    const var8 = arg0.field_9596;
    let var9 = arg0.field_9597;
    let var10 = arg0.field_9598;
    const var11 = var10;
    const var12 = arg0.field_9628 + 1;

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
    const var13 = arg0.field_9599;
    arg0.field_9599 += var11 - var10;
    if (arg0.field_9599 < var13) {
        arg0.field_9600++;
    }
    arg0.field_9601 = var2;
    arg0.field_9602 = var3;
    arg0.field_9612 = var4;
    arg0.field_9610 = var5;
    arg0.field_9615 = var6;
    arg0.field_9609 = var7;
    arg0.field_9596 = var8;
    arg0.field_9597 = var9;
    arg0.field_9598 = var10;
};

// 789 obf: g.bet.C
const method_7376 = (arg0: {
    // 789 obf: g._gvx
    field_9605: number;
    // 789 obf: g._gvw
    field_9604: number;
    // 789 obf: g._gve
    field_9591: Uint8Array | null;
    // 789 obf: g._gvf
    field_9592: number;
    // 789 obf: g._gvg
    field_9593: number;
    // 789 obf: g._gvh
    field_9594: number;
    // 789 obf: g._gvi
    field_9595: number;
}): number => method_7378(8, arg0);

// 789 obf: g.bet.v
const method_7377 = (arg0: {
    // 789 obf: g._gvx
    field_9605: number;
    // 789 obf: g._gvw
    field_9604: number;
    // 789 obf: g._gve
    field_9591: Uint8Array | null;
    // 789 obf: g._gvf
    field_9592: number;
    // 789 obf: g._gvg
    field_9593: number;
    // 789 obf: g._gvh
    field_9594: number;
    // 789 obf: g._gvi
    field_9595: number;
}): number => method_7378(1, arg0);

// 789 obf: g.bet.m
const method_7378 = (
    arg0: number,
    arg1: {
        // 789 obf: g._gvx
        field_9605: number;
        // 789 obf: g._gvw
        field_9604: number;
        // 789 obf: g._gve
        field_9591: Uint8Array | null;
        // 789 obf: g._gvf
        field_9592: number;
        // 789 obf: g._gvg
        field_9593: number;
        // 789 obf: g._gvh
        field_9594: number;
        // 789 obf: g._gvi
        field_9595: number;
    }
) => {
    while (true) {
        if (arg1.field_9605 >= arg0) {
            const var1 = (arg1.field_9604 >> (arg1.field_9605 - arg0)) & ((1 << arg0) - 1);
            arg1.field_9605 -= arg0;
            return var1;
        }
        arg1.field_9604 = (arg1.field_9604 << 8) | (arg1.field_9591![arg1.field_9592] & 255);
        arg1.field_9605 += 8;
        arg1.field_9592++;
        arg1.field_9593--;
        arg1.field_9594++;
        if (arg1.field_9594 == 0) {
            arg1.field_9595++;
        }
    }
};

// 789 obf: g.bet.j
const method_7379 = (arg0: {
    // 789 obf: g._gwo
    field_9616: number;
    // 789 obf: g._gwp
    field_9617: boolean[];
    // 789 obf: g._gwr
    field_9619: number[];
}): void => {
    arg0.field_9616 = 0;
    for (let var1 = 0; var1 < 256; var1++) {
        if (arg0.field_9617[var1]) {
            arg0.field_9619[arg0.field_9616] = var1 & 255;
            arg0.field_9616++;
        }
    }
};

// 789 obf: g.bet.g
const method_7380 = (arg0: number[], arg1: number[], arg2: number[], arg3: number[], arg4: number, arg5: number, arg6: number): void => {
    let var1 = 0;
    for (let var2 = arg4; var2 <= arg5; var2++) {
        for (let var3 = 0; var3 < arg6; var3++) {
            if (arg3[var3] == var2) {
                arg2[var1] = var3;
                var1++;
            }
        }
    }
    for (let var2 = 0; var2 < field_9765; var2++) {
        arg1[var2] = 0;
    }
    for (let var2 = 0; var2 < arg6; var2++) {
        arg1[arg3[var2] + 1]++;
    }
    for (let var2 = 1; var2 < field_9765; var2++) {
        arg1[var2] += arg1[var2 - 1];
    }
    for (let var2 = 0; var2 < field_9765; var2++) {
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
