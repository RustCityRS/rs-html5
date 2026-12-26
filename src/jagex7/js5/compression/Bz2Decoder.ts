import { Bz2State } from './Bz2State';

// 855 obf: bootstrap.bgq.b
let method_4564: (arg0: {
    // 855 obf: bootstrap._gwh
    field_1748: number;
    // 855 obf: bootstrap._gwv
    field_1757: Uint32Array;
    // 855 obf: bootstrap._gwj
    field_1749: number;
    // 855 obf: bootstrap._gwc
    field_1745: boolean;
    // 855 obf: bootstrap._gwl
    field_1750: number;
    // 855 obf: bootstrap._gwy
    field_1759: boolean[];
    // 855 obf: bootstrap._gwx
    method_1549: boolean[];
    // 855 obf: bootstrap._gww
    field_1758: number;
    // 855 obf: bootstrap._gxf
    field_1764: number[];
    // 855 obf: bootstrap._gxe
    field_1763: number[];
    // 855 obf: bootstrap._ekw
    field_1765: number[][];
    // 855 obf: bootstrap._gxg
    field_1766: number[][];
    // 855 obf: bootstrap._civ
    base: number[][];
    // 855 obf: bootstrap._gxi
    field_1767: number[][];
    // 855 obf: bootstrap._gxj
    field_1768: number[];
    // 855 obf: bootstrap._gwo
    field_1753: number[];
    // 855 obf: bootstrap._gxb
    field_1761: number[];
    // 855 obf: bootstrap._gxd
    field_1762: number[];
    // 855 obf: bootstrap._gwz
    field_1760: number[];
    // 855 obf: bootstrap._gwb
    field_1744: number;
    // 855 obf: bootstrap._gwa
    field_1743: number;
    // 855 obf: bootstrap._gws
    field_1755: number[];
    // 855 obf: bootstrap._gwm
    field_1751: number;
    // 855 obf: bootstrap._gwq
    field_1754: number;
    // 855 obf: bootstrap._gwn
    field_1752: number;
    // 855 obf: bootstrap._gxk
    field_1769: number;
    // 855 obf: bootstrap._gvr
    field_1738: Uint8Array | null;
    // 855 obf: bootstrap._gvt
    field_1739: number;
    // 855 obf: bootstrap._gvv
    field_1740: number;
    // 855 obf: bootstrap._gvx
    field_1741: number;
    // 855 obf: bootstrap._gvy
    field_1742: number;
    // 855 obf: bootstrap._gwf
    field_1747: number;
    // 855 obf: bootstrap._gwd
    field_1746: number;
    // 855 obf: bootstrap._gvj
    field_1733: Uint8Array | null;
    // 855 obf: bootstrap._gvl
    field_1734: number;
    // 855 obf: bootstrap._gvn
    field_1735: number;
    // 855 obf: bootstrap._gvo
    field_1736: number;
    // 855 obf: bootstrap._gvq
    field_1737: number;
}) => void;

// 855 obf: bootstrap.bgq.z
const field_5342 = 1;
// 855 obf: bootstrap.bgq.k
const field_5343 = 2;
// 855 obf: bootstrap.bgq.o
const field_5344 = 10;
// 855 obf: bootstrap.bgq.r
const field_5345 = 14;
// 855 obf: bootstrap.bgq.D
const field_5346 = 0;
// 855 obf: bootstrap.bgq.s
const field_5347 = 4;
// 855 obf: bootstrap.bgq.i
const field_5348 = 4096;
// 855 obf: bootstrap.bgq.c
const field_5349 = 16;
// 855 obf: bootstrap.bgq.A
const field_5350 = 258;
// 855 obf: bootstrap.bgq.n
const field_5351 = 23;
// 855 obf: bootstrap.bgq.h
const field_5352 = 0;
// 855 obf: bootstrap.bgq.e
const field_5353 = 1;
// 855 obf: bootstrap.bgq.y
const field_5354 = 6;
// 855 obf: bootstrap.bgq.q
const field_5355 = 50;
// 855 obf: bootstrap.bgq.d
const field_5356 = 4;
// 855 obf: bootstrap.bgq.B
const field_5357 = 2 + 9e5 / field_5355;
// 855 obf: bootstrap.bgq.a
const field_5358 = new Bz2State();
// 855 obf: bootstrap.bgq.t
// 855 obf: bootstrap.bgq
export class Bz2Decoder {
    private constructor() {}

    // 855 obf: bootstrap.bgq.v
    // 855 obf: bootstrap.bgq._dzj
    static decompress(arg0: ArrayBuffer, arg1: number, arg2: ArrayBuffer, arg3: number, arg4: number): number {
        (field_5358.field_1733 as Uint8Array<ArrayBuffer> | null) = new Uint8Array(arg2);
        field_5358.field_1734 = arg4;
        (field_5358.field_1738 as Uint8Array<ArrayBuffer> | null) = new Uint8Array(arg0);
        field_5358.field_1739 = 0;
        (field_5358.field_1735 as number | null) = arg3;
        (field_5358.field_1740 as number | null) = arg1;
        (field_5358.field_1747 as number | null) = 0;
        (field_5358.field_1746 as number | null) = 0;
        (field_5358.field_1736 as number | null) = 0;
        (field_5358.field_1737 as number | null) = 0;
        (field_5358.field_1741 as number | null) = 0;
        (field_5358.field_1742 as number | null) = 0;
        (field_5358.field_1749 as number | null) = 0;
        (method_4564 as ((arg0: typeof field_5358) => void) & typeof method_4564)(field_5358);
        arg1 -= field_5358.field_1740!;
        field_5358.field_1733 = null;
        field_5358.field_1738 = null;
        return arg1;
    }
}

// 855 obf: bootstrap.bgq.b
method_4564 = (arg0) => {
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
    arg0.field_1748 = 1;
    if (arg0.field_1757 === null) {
        arg0.field_1757 = new Uint32Array(new ArrayBuffer(arg0.field_1748 * 1e5 * 4));
    }
    let var25 = true;
    while (var25) {
        let var26 = method_4567(arg0);
        if (var26 == 23) {
            return;
        }
        var26 = method_4567(arg0);
        var26 = method_4567(arg0);
        var26 = method_4567(arg0);
        var26 = method_4567(arg0);
        var26 = method_4567(arg0);
        arg0.field_1749++;
        var26 = method_4567(arg0);
        var26 = method_4567(arg0);
        var26 = method_4567(arg0);
        var26 = method_4567(arg0);
        var26 = method_4568(arg0);
        if (var26 != 0) {
            arg0.field_1745 = true;
        } else {
            arg0.field_1745 = false;
        }
        arg0.field_1750 = 0;
        var26 = method_4567(arg0);
        arg0.field_1750 = (arg0.field_1750 << 8) | (var26 & 255);
        var26 = method_4567(arg0);
        arg0.field_1750 = (arg0.field_1750 << 8) | (var26 & 255);
        var26 = method_4567(arg0);
        arg0.field_1750 = (arg0.field_1750 << 8) | (var26 & 255);
        for (var3 = 0; var3 < 16; var3++) {
            var26 = method_4568(arg0);
            if (var26 == 1) {
                arg0.field_1759[var3] = true;
            } else {
                arg0.field_1759[var3] = false;
            }
        }
        for (var3 = 0; var3 < 256; var3++) {
            arg0.method_1549[var3] = false;
        }
        for (var3 = 0; var3 < 16; var3++) {
            if (arg0.field_1759[var3]) {
                for (var4 = 0; var4 < 16; var4++) {
                    var26 = method_4568(arg0);
                    if (var26 == 1) {
                        arg0.method_1549[var3 * 16 + var4] = true;
                    }
                }
            }
        }
        method_4570(arg0);
        var6 = arg0.field_1758 + 2;
        var7 = method_4569(3, arg0);
        var8 = method_4569(15, arg0);
        for (var3 = 0; var3 < var8; var3++) {
            var4 = 0;
            while (true) {
                var26 = method_4568(arg0);
                if (var26 == 0) {
                    break;
                }
                var4++;
            }
            arg0.field_1764[var3] = var4 & 255;
        }
        const var27 = new Uint8Array(new ArrayBuffer(field_5354));

        for (let var28 = 0; var28 < var7; var28++) {
            var27[var28] = var28;
        }
        for (var3 = 0; var3 < var8; var3++) {
            let var29 = arg0.field_1764[var3];
            const var30 = var27[var29];
            while (var29 > 0) {
                var27[var29] = var27[var29 - 1];
                var29--;
            }
            var27[0] = var30;
            arg0.field_1763[var3] = var30;
        }
        for (var5 = 0; var5 < var7; var5++) {
            var16 = method_4569(5, arg0);
            for (var3 = 0; var3 < var6; var3++) {
                while (true) {
                    var26 = method_4568(arg0);
                    if (var26 == 0) {
                        break;
                    }
                    var26 = method_4568(arg0);
                    if (var26 == 0) {
                        var16++;
                    } else {
                        var16--;
                    }
                }
                arg0.field_1765[var5][var3] = var16;
            }
        }
        for (var5 = 0; var5 < var7; var5++) {
            let var1 = 32;
            let var2 = 0;
            for (var3 = 0; var3 < var6; var3++) {
                if (arg0.field_1765[var5][var3] > var2) {
                    var2 = arg0.field_1765[var5][var3];
                }
                if (arg0.field_1765[var5][var3] < var1) {
                    var1 = arg0.field_1765[var5][var3];
                }
            }
            method_4571(arg0.field_1766[var5], arg0.base[var5], arg0.field_1767[var5], arg0.field_1765[var5], var1, var2, var6);
            arg0.field_1768[var5] = var1;
        }
        var9 = arg0.field_1758 + 1;
        var10 = -1;
        var11 = 0;
        for (var3 = 0; var3 <= 255; var3++) {
            arg0.field_1753[var3] = 0;
        }
        let var31 = field_5348 - 1;
        for (let var32 = 256 / field_5349 - 1; var32 >= 0; var32--) {
            for (let var33 = field_5349 - 1; var33 >= 0; var33--) {
                arg0.field_1761[var31] = (var32 * field_5349 + var33) & 255;
                var31--;
            }
            arg0.field_1762[var32] = var31 + 1;
        }
        var13 = 0;
        if (var11 == 0) {
            var10++;
            var11 = field_5355;
            var20 = arg0.field_1763[var10];
            var21 = arg0.field_1768[var20];
            var22 = arg0.field_1766[var20];
            var24 = arg0.field_1767[var20];
            var23 = arg0.base[var20];
        }
        var11--;
        var17 = var21;
        var18 = method_4569(var17, arg0);
        while (true) {
            if (var18 <= var22![var17]) {
                break;
            }
            var17++;
            var19 = method_4568(arg0);
            var18 = (var18 << 1) | var19;
        }
        var12 = var24![var18 - var23![var17]];
        while (true) {
            if (var12 == var9) {
                break;
            }
            if (var12 == field_5352 || var12 == field_5353) {
                var14 = -1;
                var15 = 1;
                do {
                    if (var12 == field_5352) {
                        var14 = var14 + 1 * var15;
                    } else if (var12 == field_5353) {
                        var14 = var14 + 2 * var15;
                    }

                    var15 = var15 * 2;
                    if (var11 == 0) {
                        var10++;
                        var11 = field_5355;
                        var20 = arg0.field_1763[var10];
                        var21 = arg0.field_1768[var20];
                        var22 = arg0.field_1766[var20];
                        var24 = arg0.field_1767[var20];
                        var23 = arg0.base[var20];
                    }
                    var11--;
                    var17 = var21;
                    var18 = method_4569(var17, arg0);
                    while (true) {
                        if (var18 <= var22![var17]) {
                            break;
                        }
                        var17++;
                        var19 = method_4568(arg0);
                        var18 = (var18 << 1) | var19;
                    }
                    var12 = var24![var18 - var23![var17]];
                } while (var12 == field_5352 || var12 == field_5353);
                var14++;
                var26 = arg0.field_1760[arg0.field_1761[arg0.field_1762[0]] & 255];
                arg0.field_1753[var26 & 255] += var14;
                while (var14 > 0) {
                    arg0.field_1757[var13] = var26 & 255;
                    var13++;
                    var14--;
                }
                continue;
            } else {
                let var34 = var12 - 1;
                if (var34 < field_5349) {
                    const var35 = arg0.field_1762[0];
                    var26 = arg0.field_1761[var35 + var34];
                    while (var34 > 3) {
                        const var36 = var35 + var34;
                        arg0.field_1761[var36] = arg0.field_1761[var36 - 1];
                        arg0.field_1761[var36 - 1] = arg0.field_1761[var36 - 2];
                        arg0.field_1761[var36 - 2] = arg0.field_1761[var36 - 3];
                        arg0.field_1761[var36 - 3] = arg0.field_1761[var36 - 4];
                        var34 -= 4;
                    }
                    while (var34 > 0) {
                        arg0.field_1761[var35 + var34] = arg0.field_1761[var35 + var34 - 1];
                        var34--;
                    }
                    arg0.field_1761[var35] = var26;
                } else {
                    let var37 = Math.floor(var34 / field_5349);
                    const var38 = var34 % field_5349;
                    let var39 = arg0.field_1762[var37] + var38;
                    var26 = arg0.field_1761[var39];
                    while (var39 > arg0.field_1762[var37]) {
                        arg0.field_1761[var39] = arg0.field_1761[var39 - 1];
                        var39--;
                    }
                    arg0.field_1762[var37]++;
                    while (var37 > 0) {
                        arg0.field_1762[var37]--;
                        arg0.field_1761[arg0.field_1762[var37]] = arg0.field_1761[arg0.field_1762[var37 - 1] + field_5349 - 1];
                        var37--;
                    }
                    arg0.field_1762[0]--;
                    arg0.field_1761[arg0.field_1762[0]] = var26;
                    if (arg0.field_1762[0] == 0) {
                        var31 = field_5348 - 1;
                        for (let var40 = 256 / field_5349 - 1; var40 >= 0; var40--) {
                            for (let var41 = field_5349 - 1; var41 >= 0; var41--) {
                                arg0.field_1761[var31] = arg0.field_1761[arg0.field_1762[var40] + var41];
                                var31--;
                            }
                            arg0.field_1762[var40] = var31 + 1;
                        }
                    }
                }
                arg0.field_1753[arg0.field_1760[var26 & 255] & 255]++;
                arg0.field_1757[var13] = arg0.field_1760[var26 & 255] & 255;
                var13++;
                if (var11 == 0) {
                    var10++;
                    var11 = field_5355;
                    var20 = arg0.field_1763[var10];
                    var21 = arg0.field_1768[var20];
                    var22 = arg0.field_1766[var20];
                    var24 = arg0.field_1767[var20];
                    var23 = arg0.base[var20];
                }
                var11--;
                var17 = var21;
                var18 = method_4569(var17, arg0);
                while (true) {
                    if (var18 <= var22![var17]) {
                        break;
                    }
                    var17++;
                    var19 = method_4568(arg0);
                    var18 = (var18 << 1) | var19;
                }
                var12 = var24![var18 - var23![var17]];
                continue;
            }
        }
        arg0.field_1744 = 0;
        arg0.field_1743 = 0;
        arg0.field_1755[0] = 0;
        for (var3 = 1; var3 <= 256; var3++) {
            arg0.field_1755[var3] = arg0.field_1753[var3 - 1];
        }
        for (var3 = 1; var3 <= 256; var3++) {
            arg0.field_1755[var3] += arg0.field_1755[var3 - 1];
        }
        for (var3 = 0; var3 < var13; var3++) {
            var26 = arg0.field_1757[var3] & 255;
            arg0.field_1757[arg0.field_1755[var26 & 255]] |= var3 << 8;
            arg0.field_1755[var26 & 255]++;
        }
        arg0.field_1751 = arg0.field_1757[arg0.field_1750] >> 8;
        arg0.field_1754 = 0;
        arg0.field_1751 = arg0.field_1757[arg0.field_1751];
        arg0.field_1752 = arg0.field_1751 & 255;
        arg0.field_1751 >>= 8;
        arg0.field_1754++;
        arg0.field_1769 = var13;
        method_4566(arg0);
        if (arg0.field_1754 == arg0.field_1769 + 1 && arg0.field_1744 == 0) {
            var25 = true;
        } else {
            var25 = false;
        }
    }
    return;
};

// 855 obf: bootstrap.bgq.x
const method_4566 = (arg0: {
    // 855 obf: bootstrap._gwa
    field_1743: number;
    // 855 obf: bootstrap._gwb
    field_1744: number;
    // 855 obf: bootstrap._gwq
    field_1754: number;
    // 855 obf: bootstrap._gwn
    field_1752: number;
    // 855 obf: bootstrap._gwv
    field_1757: Uint32Array;
    // 855 obf: bootstrap._gwm
    field_1751: number;
    // 855 obf: bootstrap._gvr
    field_1738: Uint8Array | null;
    // 855 obf: bootstrap._gvt
    field_1739: number;
    // 855 obf: bootstrap._gvv
    field_1740: number;
    // 855 obf: bootstrap._gxk
    field_1769: number;
    // 855 obf: bootstrap._gvx
    field_1741: number;
    // 855 obf: bootstrap._gvy
    field_1742: number;
}): void => {
    let var1: number;
    let var2 = arg0.field_1743;
    let var3 = arg0.field_1744;
    let var4 = arg0.field_1754;
    let var5 = arg0.field_1752;
    const var6 = arg0.field_1757;
    let var7 = arg0.field_1751;
    const var8 = arg0.field_1738;
    let var9 = arg0.field_1739;
    let var10 = arg0.field_1740;
    const var11 = var10;
    const var12 = arg0.field_1769 + 1;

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
    const var13 = arg0.field_1741;
    arg0.field_1741 += var11 - var10;
    if (arg0.field_1741 < var13) {
        arg0.field_1742++;
    }
    arg0.field_1743 = var2;
    arg0.field_1744 = var3;
    arg0.field_1754 = var4;
    arg0.field_1752 = var5;
    arg0.field_1757 = var6;
    arg0.field_1751 = var7;
    arg0.field_1738 = var8;
    arg0.field_1739 = var9;
    arg0.field_1740 = var10;
};

// 855 obf: bootstrap.bgq.C
const method_4567 = (arg0: {
    // 855 obf: bootstrap._gwf
    field_1747: number;
    // 855 obf: bootstrap._gwd
    field_1746: number;
    // 855 obf: bootstrap._gvj
    field_1733: Uint8Array | null;
    // 855 obf: bootstrap._gvl
    field_1734: number;
    // 855 obf: bootstrap._gvn
    field_1735: number;
    // 855 obf: bootstrap._gvo
    field_1736: number;
    // 855 obf: bootstrap._gvq
    field_1737: number;
}): number => method_4569(8, arg0);

// 855 obf: bootstrap.bgq.u
const method_4568 = (arg0: {
    // 855 obf: bootstrap._gwf
    field_1747: number;
    // 855 obf: bootstrap._gwd
    field_1746: number;
    // 855 obf: bootstrap._gvj
    field_1733: Uint8Array | null;
    // 855 obf: bootstrap._gvl
    field_1734: number;
    // 855 obf: bootstrap._gvn
    field_1735: number;
    // 855 obf: bootstrap._gvo
    field_1736: number;
    // 855 obf: bootstrap._gvq
    field_1737: number;
}): number => method_4569(1, arg0);

// 855 obf: bootstrap.bgq.m
const method_4569 = (
    arg0: number,
    arg1: {
        // 855 obf: bootstrap._gwf
        field_1747: number;
        // 855 obf: bootstrap._gwd
        field_1746: number;
        // 855 obf: bootstrap._gvj
        field_1733: Uint8Array | null;
        // 855 obf: bootstrap._gvl
        field_1734: number;
        // 855 obf: bootstrap._gvn
        field_1735: number;
        // 855 obf: bootstrap._gvo
        field_1736: number;
        // 855 obf: bootstrap._gvq
        field_1737: number;
    }
) => {
    while (true) {
        if (arg1.field_1747 >= arg0) {
            const var1 = (arg1.field_1746 >> (arg1.field_1747 - arg0)) & ((1 << arg0) - 1);
            arg1.field_1747 -= arg0;
            return var1;
        }
        arg1.field_1746 = (arg1.field_1746 << 8) | (arg1.field_1733![arg1.field_1734] & 255);
        arg1.field_1747 += 8;
        arg1.field_1734++;
        arg1.field_1735--;
        arg1.field_1736++;
        if (arg1.field_1736 == 0) {
            arg1.field_1737++;
        }
    }
};

// 855 obf: bootstrap.bgq.j
const method_4570 = (arg0: {
    // 855 obf: bootstrap._gww
    field_1758: number;
    // 855 obf: bootstrap._gwx
    method_1549: boolean[];
    // 855 obf: bootstrap._gwz
    field_1760: number[];
}): void => {
    arg0.field_1758 = 0;
    for (let var1 = 0; var1 < 256; var1++) {
        if (arg0.method_1549[var1]) {
            arg0.field_1760[arg0.field_1758] = var1 & 255;
            arg0.field_1758++;
        }
    }
};

// 855 obf: bootstrap.bgq.g
const method_4571 = (arg0: number[], arg1: number[], arg2: number[], arg3: number[], arg4: number, arg5: number, arg6: number): void => {
    let var1 = 0;
    for (let var2 = arg4; var2 <= arg5; var2++) {
        for (let var3 = 0; var3 < arg6; var3++) {
            if (arg3[var3] == var2) {
                arg2[var1] = var3;
                var1++;
            }
        }
    }
    for (let var2 = 0; var2 < field_5351; var2++) {
        arg1[var2] = 0;
    }
    for (let var2 = 0; var2 < arg6; var2++) {
        arg1[arg3[var2] + 1]++;
    }
    for (let var2 = 1; var2 < field_5351; var2++) {
        arg1[var2] += arg1[var2 - 1];
    }
    for (let var2 = 0; var2 < field_5351; var2++) {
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
