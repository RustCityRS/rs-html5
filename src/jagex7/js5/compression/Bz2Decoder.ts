import { Bz2State } from './Bz2State';

// 831 obf: bootstrap.ob.b
let method_4497: (arg0: {
    // 831 obf: bootstrap._gxu
    field_1671: number;
    // 831 obf: bootstrap._gyh
    field_1680: Uint32Array;
    // 831 obf: bootstrap._gxv
    field_1672: number;
    // 831 obf: bootstrap._gxq
    field_1668: boolean;
    // 831 obf: bootstrap._gxw
    field_1673: number;
    // 831 obf: bootstrap._gyl
    field_1682: boolean[];
    // 831 obf: bootstrap._gyk
    method_1209: boolean[];
    // 831 obf: bootstrap._gyj
    field_1681: number;
    // 831 obf: bootstrap._gys
    field_1687: number[];
    // 831 obf: bootstrap._gyq
    field_1686: number[];
    // 831 obf: bootstrap._eoo
    field_1688: number[][];
    // 831 obf: bootstrap._gyu
    field_1689: number[][];
    // 831 obf: bootstrap._cjz
    base: number[][];
    // 831 obf: bootstrap._gyv
    field_1690: number[][];
    // 831 obf: bootstrap._gyw
    field_1691: number[];
    // 831 obf: bootstrap._gya
    field_1676: number[];
    // 831 obf: bootstrap._gyo
    field_1684: number[];
    // 831 obf: bootstrap._gyp
    field_1685: number[];
    // 831 obf: bootstrap._gym
    field_1683: number[];
    // 831 obf: bootstrap._gxo
    field_1667: number;
    // 831 obf: bootstrap._gxm
    field_1666: number;
    // 831 obf: bootstrap._gyd
    field_1678: number[];
    // 831 obf: bootstrap._gxx
    field_1674: number;
    // 831 obf: bootstrap._gyc
    field_1677: number;
    // 831 obf: bootstrap._gxy
    field_1675: number;
    // 831 obf: bootstrap._gyx
    field_1692: number;
    // 831 obf: bootstrap._gxh
    field_1661: Uint8Array | null;
    // 831 obf: bootstrap._gxi
    field_1662: number;
    // 831 obf: bootstrap._gxj
    field_1663: number;
    // 831 obf: bootstrap._gxk
    field_1664: number;
    // 831 obf: bootstrap._gxl
    field_1665: number;
    // 831 obf: bootstrap._gxs
    field_1670: number;
    // 831 obf: bootstrap._gxr
    field_1669: number;
    // 831 obf: bootstrap._gxb
    field_1656: Uint8Array | null;
    // 831 obf: bootstrap._gxc
    field_1657: number;
    // 831 obf: bootstrap._gxd
    field_1658: number;
    // 831 obf: bootstrap._gxe
    field_1659: number;
    // 831 obf: bootstrap._gxg
    field_1660: number;
}) => void;

// 831 obf: bootstrap.ob.z
const field_5226 = 1;
// 831 obf: bootstrap.ob.m
const field_5227 = 2;
// 831 obf: bootstrap.ob.q
const field_5228 = 10;
// 831 obf: bootstrap.ob.s
const field_5229 = 14;
// 831 obf: bootstrap.ob.D
const field_5230 = 0;
// 831 obf: bootstrap.ob.t
const field_5231 = 4;
// 831 obf: bootstrap.ob.i
const field_5232 = 4096;
// 831 obf: bootstrap.ob.c
const field_5233 = 16;
// 831 obf: bootstrap.ob.A
const field_5234 = 258;
// 831 obf: bootstrap.ob.o
const field_5235 = 23;
// 831 obf: bootstrap.ob.h
const field_5236 = 0;
// 831 obf: bootstrap.ob.e
const field_5237 = 1;
// 831 obf: bootstrap.ob.y
const field_5238 = 6;
// 831 obf: bootstrap.ob.r
const field_5239 = 50;
// 831 obf: bootstrap.ob.d
const field_5240 = 4;
// 831 obf: bootstrap.ob.B
const field_5241 = 2 + 9e5 / field_5239;
// 831 obf: bootstrap.ob.a
const field_5242 = new Bz2State();
// 831 obf: bootstrap.ob.u
// 831 obf: bootstrap.ob
export class Bz2Decoder {
    private constructor() {}

    // 831 obf: bootstrap.ob.k
    // 831 obf: bootstrap.ob._ecr
    static decompress(arg0: ArrayBuffer, arg1: number, arg2: ArrayBuffer, arg3: number, arg4: number): number {
        (field_5242.field_1656 as Uint8Array<ArrayBuffer> | null) = new Uint8Array(arg2);
        field_5242.field_1657 = arg4;
        (field_5242.field_1661 as Uint8Array<ArrayBuffer> | null) = new Uint8Array(arg0);
        field_5242.field_1662 = 0;
        (field_5242.field_1658 as number | null) = arg3;
        (field_5242.field_1663 as number | null) = arg1;
        (field_5242.field_1670 as number | null) = 0;
        (field_5242.field_1669 as number | null) = 0;
        (field_5242.field_1659 as number | null) = 0;
        (field_5242.field_1660 as number | null) = 0;
        (field_5242.field_1664 as number | null) = 0;
        (field_5242.field_1665 as number | null) = 0;
        (field_5242.field_1672 as number | null) = 0;
        (method_4497 as ((arg0: typeof field_5242) => void) & typeof method_4497)(field_5242);
        arg1 -= field_5242.field_1663!;
        field_5242.field_1656 = null;
        field_5242.field_1661 = null;
        return arg1;
    }
}

// 831 obf: bootstrap.ob.b
method_4497 = (arg0) => {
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
    arg0.field_1671 = 1;
    if (arg0.field_1680 === null) {
        arg0.field_1680 = new Uint32Array(new ArrayBuffer(arg0.field_1671 * 1e5 * 4));
    }
    let var25 = true;
    while (var25) {
        let var26 = method_4500(arg0);
        if (var26 == 23) {
            return;
        }
        var26 = method_4500(arg0);
        var26 = method_4500(arg0);
        var26 = method_4500(arg0);
        var26 = method_4500(arg0);
        var26 = method_4500(arg0);
        arg0.field_1672++;
        var26 = method_4500(arg0);
        var26 = method_4500(arg0);
        var26 = method_4500(arg0);
        var26 = method_4500(arg0);
        var26 = method_4501(arg0);
        if (var26 != 0) {
            arg0.field_1668 = true;
        } else {
            arg0.field_1668 = false;
        }
        arg0.field_1673 = 0;
        var26 = method_4500(arg0);
        arg0.field_1673 = (arg0.field_1673 << 8) | (var26 & 255);
        var26 = method_4500(arg0);
        arg0.field_1673 = (arg0.field_1673 << 8) | (var26 & 255);
        var26 = method_4500(arg0);
        arg0.field_1673 = (arg0.field_1673 << 8) | (var26 & 255);
        for (var3 = 0; var3 < 16; var3++) {
            var26 = method_4501(arg0);
            if (var26 == 1) {
                arg0.field_1682[var3] = true;
            } else {
                arg0.field_1682[var3] = false;
            }
        }
        for (var3 = 0; var3 < 256; var3++) {
            arg0.method_1209[var3] = false;
        }
        for (var3 = 0; var3 < 16; var3++) {
            if (arg0.field_1682[var3]) {
                for (var4 = 0; var4 < 16; var4++) {
                    var26 = method_4501(arg0);
                    if (var26 == 1) {
                        arg0.method_1209[var3 * 16 + var4] = true;
                    }
                }
            }
        }
        method_4503(arg0);
        var6 = arg0.field_1681 + 2;
        var7 = method_4502(3, arg0);
        var8 = method_4502(15, arg0);
        for (var3 = 0; var3 < var8; var3++) {
            var4 = 0;
            while (true) {
                var26 = method_4501(arg0);
                if (var26 == 0) {
                    break;
                }
                var4++;
            }
            arg0.field_1687[var3] = var4 & 255;
        }
        const var27 = new Uint8Array(new ArrayBuffer(field_5238));

        for (let var28 = 0; var28 < var7; var28++) {
            var27[var28] = var28;
        }
        for (var3 = 0; var3 < var8; var3++) {
            let var29 = arg0.field_1687[var3];
            const var30 = var27[var29];
            while (var29 > 0) {
                var27[var29] = var27[var29 - 1];
                var29--;
            }
            var27[0] = var30;
            arg0.field_1686[var3] = var30;
        }
        for (var5 = 0; var5 < var7; var5++) {
            var16 = method_4502(5, arg0);
            for (var3 = 0; var3 < var6; var3++) {
                while (true) {
                    var26 = method_4501(arg0);
                    if (var26 == 0) {
                        break;
                    }
                    var26 = method_4501(arg0);
                    if (var26 == 0) {
                        var16++;
                    } else {
                        var16--;
                    }
                }
                arg0.field_1688[var5][var3] = var16;
            }
        }
        for (var5 = 0; var5 < var7; var5++) {
            let var1 = 32;
            let var2 = 0;
            for (var3 = 0; var3 < var6; var3++) {
                if (arg0.field_1688[var5][var3] > var2) {
                    var2 = arg0.field_1688[var5][var3];
                }
                if (arg0.field_1688[var5][var3] < var1) {
                    var1 = arg0.field_1688[var5][var3];
                }
            }
            method_4504(arg0.field_1689[var5], arg0.base[var5], arg0.field_1690[var5], arg0.field_1688[var5], var1, var2, var6);
            arg0.field_1691[var5] = var1;
        }
        var9 = arg0.field_1681 + 1;
        var10 = -1;
        var11 = 0;
        for (var3 = 0; var3 <= 255; var3++) {
            arg0.field_1676[var3] = 0;
        }
        let var31 = field_5232 - 1;
        for (let var32 = 256 / field_5233 - 1; var32 >= 0; var32--) {
            for (let var33 = field_5233 - 1; var33 >= 0; var33--) {
                arg0.field_1684[var31] = (var32 * field_5233 + var33) & 255;
                var31--;
            }
            arg0.field_1685[var32] = var31 + 1;
        }
        var13 = 0;
        if (var11 == 0) {
            var10++;
            var11 = field_5239;
            var20 = arg0.field_1686[var10];
            var21 = arg0.field_1691[var20];
            var22 = arg0.field_1689[var20];
            var24 = arg0.field_1690[var20];
            var23 = arg0.base[var20];
        }
        var11--;
        var17 = var21;
        var18 = method_4502(var17, arg0);
        while (true) {
            if (var18 <= var22![var17]) {
                break;
            }
            var17++;
            var19 = method_4501(arg0);
            var18 = (var18 << 1) | var19;
        }
        var12 = var24![var18 - var23![var17]];
        while (true) {
            if (var12 == var9) {
                break;
            }
            if (var12 == field_5236 || var12 == field_5237) {
                var14 = -1;
                var15 = 1;
                do {
                    if (var12 == field_5236) {
                        var14 = var14 + 1 * var15;
                    } else if (var12 == field_5237) {
                        var14 = var14 + 2 * var15;
                    }

                    var15 = var15 * 2;
                    if (var11 == 0) {
                        var10++;
                        var11 = field_5239;
                        var20 = arg0.field_1686[var10];
                        var21 = arg0.field_1691[var20];
                        var22 = arg0.field_1689[var20];
                        var24 = arg0.field_1690[var20];
                        var23 = arg0.base[var20];
                    }
                    var11--;
                    var17 = var21;
                    var18 = method_4502(var17, arg0);
                    while (true) {
                        if (var18 <= var22![var17]) {
                            break;
                        }
                        var17++;
                        var19 = method_4501(arg0);
                        var18 = (var18 << 1) | var19;
                    }
                    var12 = var24![var18 - var23![var17]];
                } while (var12 == field_5236 || var12 == field_5237);
                var14++;
                var26 = arg0.field_1683[arg0.field_1684[arg0.field_1685[0]] & 255];
                arg0.field_1676[var26 & 255] += var14;
                while (var14 > 0) {
                    arg0.field_1680[var13] = var26 & 255;
                    var13++;
                    var14--;
                }
                continue;
            } else {
                let var34 = var12 - 1;
                if (var34 < field_5233) {
                    const var35 = arg0.field_1685[0];
                    var26 = arg0.field_1684[var35 + var34];
                    while (var34 > 3) {
                        const var36 = var35 + var34;
                        arg0.field_1684[var36] = arg0.field_1684[var36 - 1];
                        arg0.field_1684[var36 - 1] = arg0.field_1684[var36 - 2];
                        arg0.field_1684[var36 - 2] = arg0.field_1684[var36 - 3];
                        arg0.field_1684[var36 - 3] = arg0.field_1684[var36 - 4];
                        var34 -= 4;
                    }
                    while (var34 > 0) {
                        arg0.field_1684[var35 + var34] = arg0.field_1684[var35 + var34 - 1];
                        var34--;
                    }
                    arg0.field_1684[var35] = var26;
                } else {
                    let var37 = Math.floor(var34 / field_5233);
                    const var38 = var34 % field_5233;
                    let var39 = arg0.field_1685[var37] + var38;
                    var26 = arg0.field_1684[var39];
                    while (var39 > arg0.field_1685[var37]) {
                        arg0.field_1684[var39] = arg0.field_1684[var39 - 1];
                        var39--;
                    }
                    arg0.field_1685[var37]++;
                    while (var37 > 0) {
                        arg0.field_1685[var37]--;
                        arg0.field_1684[arg0.field_1685[var37]] = arg0.field_1684[arg0.field_1685[var37 - 1] + field_5233 - 1];
                        var37--;
                    }
                    arg0.field_1685[0]--;
                    arg0.field_1684[arg0.field_1685[0]] = var26;
                    if (arg0.field_1685[0] == 0) {
                        var31 = field_5232 - 1;
                        for (let var40 = 256 / field_5233 - 1; var40 >= 0; var40--) {
                            for (let var41 = field_5233 - 1; var41 >= 0; var41--) {
                                arg0.field_1684[var31] = arg0.field_1684[arg0.field_1685[var40] + var41];
                                var31--;
                            }
                            arg0.field_1685[var40] = var31 + 1;
                        }
                    }
                }
                arg0.field_1676[arg0.field_1683[var26 & 255] & 255]++;
                arg0.field_1680[var13] = arg0.field_1683[var26 & 255] & 255;
                var13++;
                if (var11 == 0) {
                    var10++;
                    var11 = field_5239;
                    var20 = arg0.field_1686[var10];
                    var21 = arg0.field_1691[var20];
                    var22 = arg0.field_1689[var20];
                    var24 = arg0.field_1690[var20];
                    var23 = arg0.base[var20];
                }
                var11--;
                var17 = var21;
                var18 = method_4502(var17, arg0);
                while (true) {
                    if (var18 <= var22![var17]) {
                        break;
                    }
                    var17++;
                    var19 = method_4501(arg0);
                    var18 = (var18 << 1) | var19;
                }
                var12 = var24![var18 - var23![var17]];
                continue;
            }
        }
        arg0.field_1667 = 0;
        arg0.field_1666 = 0;
        arg0.field_1678[0] = 0;
        for (var3 = 1; var3 <= 256; var3++) {
            arg0.field_1678[var3] = arg0.field_1676[var3 - 1];
        }
        for (var3 = 1; var3 <= 256; var3++) {
            arg0.field_1678[var3] += arg0.field_1678[var3 - 1];
        }
        for (var3 = 0; var3 < var13; var3++) {
            var26 = arg0.field_1680[var3] & 255;
            arg0.field_1680[arg0.field_1678[var26 & 255]] |= var3 << 8;
            arg0.field_1678[var26 & 255]++;
        }
        arg0.field_1674 = arg0.field_1680[arg0.field_1673] >> 8;
        arg0.field_1677 = 0;
        arg0.field_1674 = arg0.field_1680[arg0.field_1674];
        arg0.field_1675 = arg0.field_1674 & 255;
        arg0.field_1674 >>= 8;
        arg0.field_1677++;
        arg0.field_1692 = var13;
        method_4499(arg0);
        if (arg0.field_1677 == arg0.field_1692 + 1 && arg0.field_1667 == 0) {
            var25 = true;
        } else {
            var25 = false;
        }
    }
    return;
};

// 831 obf: bootstrap.ob.x
const method_4499 = (arg0: {
    // 831 obf: bootstrap._gxm
    field_1666: number;
    // 831 obf: bootstrap._gxo
    field_1667: number;
    // 831 obf: bootstrap._gyc
    field_1677: number;
    // 831 obf: bootstrap._gxy
    field_1675: number;
    // 831 obf: bootstrap._gyh
    field_1680: Uint32Array;
    // 831 obf: bootstrap._gxx
    field_1674: number;
    // 831 obf: bootstrap._gxh
    field_1661: Uint8Array | null;
    // 831 obf: bootstrap._gxi
    field_1662: number;
    // 831 obf: bootstrap._gxj
    field_1663: number;
    // 831 obf: bootstrap._gyx
    field_1692: number;
    // 831 obf: bootstrap._gxk
    field_1664: number;
    // 831 obf: bootstrap._gxl
    field_1665: number;
}): void => {
    let var1: number;
    let var2 = arg0.field_1666;
    let var3 = arg0.field_1667;
    let var4 = arg0.field_1677;
    let var5 = arg0.field_1675;
    const var6 = arg0.field_1680;
    let var7 = arg0.field_1674;
    const var8 = arg0.field_1661;
    let var9 = arg0.field_1662;
    let var10 = arg0.field_1663;
    const var11 = var10;
    const var12 = arg0.field_1692 + 1;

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
    const var13 = arg0.field_1664;
    arg0.field_1664 += var11 - var10;
    if (arg0.field_1664 < var13) {
        arg0.field_1665++;
    }
    arg0.field_1666 = var2;
    arg0.field_1667 = var3;
    arg0.field_1677 = var4;
    arg0.field_1675 = var5;
    arg0.field_1680 = var6;
    arg0.field_1674 = var7;
    arg0.field_1661 = var8;
    arg0.field_1662 = var9;
    arg0.field_1663 = var10;
};

// 831 obf: bootstrap.ob.C
const method_4500 = (arg0: {
    // 831 obf: bootstrap._gxs
    field_1670: number;
    // 831 obf: bootstrap._gxr
    field_1669: number;
    // 831 obf: bootstrap._gxb
    field_1656: Uint8Array | null;
    // 831 obf: bootstrap._gxc
    field_1657: number;
    // 831 obf: bootstrap._gxd
    field_1658: number;
    // 831 obf: bootstrap._gxe
    field_1659: number;
    // 831 obf: bootstrap._gxg
    field_1660: number;
}): number => method_4502(8, arg0);

// 831 obf: bootstrap.ob.v
const method_4501 = (arg0: {
    // 831 obf: bootstrap._gxs
    field_1670: number;
    // 831 obf: bootstrap._gxr
    field_1669: number;
    // 831 obf: bootstrap._gxb
    field_1656: Uint8Array | null;
    // 831 obf: bootstrap._gxc
    field_1657: number;
    // 831 obf: bootstrap._gxd
    field_1658: number;
    // 831 obf: bootstrap._gxe
    field_1659: number;
    // 831 obf: bootstrap._gxg
    field_1660: number;
}): number => method_4502(1, arg0);

// 831 obf: bootstrap.ob.n
const method_4502 = (
    arg0: number,
    arg1: {
        // 831 obf: bootstrap._gxs
        field_1670: number;
        // 831 obf: bootstrap._gxr
        field_1669: number;
        // 831 obf: bootstrap._gxb
        field_1656: Uint8Array | null;
        // 831 obf: bootstrap._gxc
        field_1657: number;
        // 831 obf: bootstrap._gxd
        field_1658: number;
        // 831 obf: bootstrap._gxe
        field_1659: number;
        // 831 obf: bootstrap._gxg
        field_1660: number;
    }
) => {
    while (true) {
        if (arg1.field_1670 >= arg0) {
            const var1 = (arg1.field_1669 >> (arg1.field_1670 - arg0)) & ((1 << arg0) - 1);
            arg1.field_1670 -= arg0;
            return var1;
        }
        arg1.field_1669 = (arg1.field_1669 << 8) | (arg1.field_1656![arg1.field_1657] & 255);
        arg1.field_1670 += 8;
        arg1.field_1657++;
        arg1.field_1658--;
        arg1.field_1659++;
        if (arg1.field_1659 == 0) {
            arg1.field_1660++;
        }
    }
};

// 831 obf: bootstrap.ob.j
const method_4503 = (arg0: {
    // 831 obf: bootstrap._gyj
    field_1681: number;
    // 831 obf: bootstrap._gyk
    method_1209: boolean[];
    // 831 obf: bootstrap._gym
    field_1683: number[];
}): void => {
    arg0.field_1681 = 0;
    for (let var1 = 0; var1 < 256; var1++) {
        if (arg0.method_1209[var1]) {
            arg0.field_1683[arg0.field_1681] = var1 & 255;
            arg0.field_1681++;
        }
    }
};

// 831 obf: bootstrap.ob.g
const method_4504 = (arg0: number[], arg1: number[], arg2: number[], arg3: number[], arg4: number, arg5: number, arg6: number): void => {
    let var1 = 0;
    for (let var2 = arg4; var2 <= arg5; var2++) {
        for (let var3 = 0; var3 < arg6; var3++) {
            if (arg3[var3] == var2) {
                arg2[var1] = var3;
                var1++;
            }
        }
    }
    for (let var2 = 0; var2 < field_5235; var2++) {
        arg1[var2] = 0;
    }
    for (let var2 = 0; var2 < arg6; var2++) {
        arg1[arg3[var2] + 1]++;
    }
    for (let var2 = 1; var2 < field_5235; var2++) {
        arg1[var2] += arg1[var2 - 1];
    }
    for (let var2 = 0; var2 < field_5235; var2++) {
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
