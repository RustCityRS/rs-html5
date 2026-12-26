// 789 obf: g.lv.P
let method_7381: () => void;
// 789 obf: g.lv.H
let method_7382: (arg0: number[], arg1: number, arg2: number) => number;

// 789 obf: g.lv.q
const field_9774 = 32768;
// 789 obf: g.lv.A
const field_9775 = 0;
// 789 obf: g.lv.I
const field_9776 = 1;
// 789 obf: g.lv.j
const field_9777 = 2;
// 789 obf: g.lv.V
const field_9778 = 9;
// 789 obf: g.lv.i
const field_9779 = 6;
// 789 obf: g.lv.x
const field_9780 = 32768;
// 789 obf: g.lv.a
const field_9781 = 64;
// 789 obf: g.lv.F
let field_9782: Uint8Array | null = null;
// 789 obf: g.lv.m
let field_9783: number;
// 789 obf: g.lv.T
let field_9784: unknown = null;
// 789 obf: g.lv.b
let field_9785: unknown;
// 789 obf: g.lv.M
let field_9786: number;
let field_9787: number;
// 789 obf: g.lv.v
let field_9788: number;
// 789 obf: g.lv.u
let field_9789: number;
// 789 obf: g.lv.X
let field_9790: number;
// 789 obf: g.lv.O
let field_9791: boolean;
// 789 obf: g.lv.W
let field_9792: number;
// 789 obf: g.lv.B
let field_9793: number;
// 789 obf: g.lv.o
let field_9794: {
    // 789 obf: g.list
    list: { b: number; n: number }[];
} | null;
let field_9795: {
    // 789 obf: g.list
    list: unknown[];
};
// 789 obf: g.lv.g
let field_9796: number;
let field_9797: number;
// 789 obf: g.lv.E
let field_9798: Uint8Array | null;
// 789 obf: g.lv.G
let field_9799: number;
// 789 obf: g.lv.t
let field_9800: number;
// 789 obf: g.lv.R
const field_9801 = new Array<number>(0, 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047, 4095, 8191, 16383, 32767, 65535);
// 789 obf: g.lv.c
const field_9802 = new Array<number>(
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    13,
    15,
    17,
    19,
    23,
    27,
    31,
    35,
    43,
    51,
    59,
    67,
    83,
    99,
    115,
    131,
    163,
    195,
    227,
    258,
    0,
    0
);
// 789 obf: g.lv.L
const field_9803 = new Array<number>(0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 99, 99);
// 789 obf: g.lv.J
const field_9804 = new Array<number>(
    1,
    2,
    3,
    4,
    5,
    7,
    9,
    13,
    17,
    25,
    33,
    49,
    65,
    97,
    129,
    193,
    257,
    385,
    513,
    769,
    1025,
    1537,
    2049,
    3073,
    4097,
    6145,
    8193,
    12289,
    16385,
    24577
);
// 789 obf: g.lv.C
const field_9805 = new Array<number>(0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13);
// 789 obf: g.lv.s
const field_9806 = new Array<number>(16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15);
// 789 obf: g.lv.N
// 789 obf: g.lv
export class Inflater {
    private constructor() {}

    // 789 obf: g.lv.S
    // 789 obf: g.lv._cyl
    static inflate(arg0: ArrayBuffer, arg1: ArrayBuffer, arg2: number): void {
        method_7381();
        field_9798 = new Uint8Array(arg1);
        field_9799 = arg2;
        if (field_9798[arg2] != 31 || field_9798[arg2 + 1] != 139) {
            throw new Error('804 ');
        }
        field_9799 += 10;
        field_9800 = arg1.byteLength - 4;
        const var1 = new Array<number>(1024);
        const var2 = new Uint8Array(arg0);
        let var3 = method_7382(var1, 0, var1.length);
        let var4 = 0;
        let var5 = 0;
        while (var3 > 0) {
            for (var4 = 0; var4 < var3; var4++) {
                var2[var5++] = var1[var4];
            }
            var3 = method_7382(var1, 0, var1.length);
        }
        field_9798 = null;
    }
}

// 789 obf: g.lv.n
const method_7384 = (arg0: number[], arg1: number, arg2: number, arg3: number[] | null, arg4: number[] | null, arg5: number) => {
    const var1 = {
        field_9639: 16,
        field_9640: 288,
        status: 0,
        root: null,
        m: 0
    };

    const var2 = new Array<number>(var1.field_9639 + 1);

    let var3: number;

    let var4: number;
    let var5: number;

    const var6 = new Array<number>(var1.field_9639 + 1);

    const var7 = {
        e: 0,
        b: 0,
        n: 0,
        t: null
    };
    const var8 = new Array<
        { e: number; b: number; n: number; t: { e: number; b: number; n: number; t: unknown[] | null }[] | null }[] | null
    >(var1.field_9639);
    const var9 = new Array<number>(var1.field_9640);

    const var10 = new Array<number>(var1.field_9639 + 1);

    let var11: number;

    let var12: {
        // 789 obf: g.next
        next: { next: null; list: null } | null;
        // 789 obf: g.list
        list: { e: number; b: number; n: number; t: unknown[] | null }[] | null;
    } | null = (var1.root = null);
    for (var4 = 0; var4 < var2.length; var4++) {
        var2[var4] = 0;
    }
    for (var4 = 0; var4 < var6.length; var4++) {
        var6[var4] = 0;
    }
    for (var4 = 0; var4 < var8.length; var4++) {
        var8[var4] = null;
    }
    for (var4 = 0; var4 < var9.length; var4++) {
        var9[var4] = 0;
    }
    for (var4 = 0; var4 < var10.length; var4++) {
        var10[var4] = 0;
    }
    const var13 = arg1 > 256 ? arg0[256] : var1.field_9639;
    let var14: number[] = arg0;
    let var15 = 0;
    var4 = arg1;
    do {
        var2[var14[var15]]++;
        var15++;
    } while (--var4 > 0);
    if (var2[0] == arg1) {
        var1.root = null;
        var1.m = 0;
        var1.status = 0;
        return;
    }
    for (var5 = 1; var5 <= var1.field_9639; var5++) {
        if (var2[var5] != 0) {
            break;
        }
    }
    let var16 = var5;
    if (arg5 < var5) {
        arg5 = var5;
    }
    for (var4 = var1.field_9639; var4 != 0; var4--) {
        if (var2[var4] != 0) {
            break;
        }
    }
    const var17 = var4;
    if (arg5 > var4) {
        arg5 = var4;
    }
    for (var11 = 1 << var5; var5 < var4; var5++, var11 <<= 1) {
        if ((var11 -= var2[var5]) < 0) {
            var1.status = 2;
            var1.m = arg5;
            return;
        }
    }
    if ((var11 -= var2[var4]) < 0) {
        var1.status = 2;
        var1.m = arg5;
        return;
    }
    var2[var4] += var11;
    var10[1] = var5 = 0;
    var14 = var2;
    var15 = 1;
    let var18 = 2;
    while (--var4 > 0) {
        var10[var18++] = var5 += var14[var15++];
    }
    var14 = arg0;
    var15 = 0;
    var4 = 0;
    do {
        if ((var5 = var14[var15++]) != 0) {
            var9[var10[var5]++] = var4;
        }
    } while (++var4 < arg1);
    arg1 = var10[var17];
    var10[0] = var4 = 0;
    var14 = var9;
    var15 = 0;
    let var19: number = -1;
    let var20: number = (var6[0] = 0);
    let var21: { e: number; b: number; n: number; t: unknown[] | null }[] | null = null;
    let var22 = 0;
    for (; var16 <= var17; var16++) {
        let var23 = var2[var16];
        while (var23-- > 0) {
            while (var16 > var20 + var6[1 + var19]) {
                var20 += var6[1 + var19];
                var19++;
                var22 = (var22 = var17 - var20) > arg5 ? arg5 : var22;
                if ((var3 = 1 << (var5 = var16 - var20)) > var23 + 1) {
                    var3 -= var23 + 1;
                    var18 = var16;
                    while (++var5 < var22) {
                        if ((var3 <<= 1) <= var2[++var18]) {
                            break;
                        }
                        var3 -= var2[var18];
                    }
                }
                if (var20 + var5 > var13 && var20 < var13) {
                    var5 = var13 - var20;
                }
                var22 = 1 << var5;
                var6[1 + var19] = var5;
                var21 = new Array<{ e: number; b: number; n: number; t: { e: number; b: number; n: number; t: unknown }[] | null }>(var22);
                for (let var24 = 0; var24 < var22; var24++) {
                    var21[var24] = {
                        e: 0,
                        b: 0,
                        n: 0,
                        t: null
                    };
                }
                if (var12 == null) {
                    var12 = (var1.root as { next: null; list: null } | null) = {
                        next: null,
                        list: null
                    };
                } else {
                    var12 = (var12.next as { next: null; list: null } | null) = {
                        next: null,
                        list: null
                    };
                }
                var12.next = null;
                var12.list = var21;
                (var8[var19] as
                    | { e: number; b: number; n: number; t: { e: number; b: number; n: number; t: unknown[] | null }[] | null }[]
                    | { e: number; b: number; n: number; t: unknown[] | null }[]
                    | null) = var21;
                if (var19 > 0) {
                    var10[var19] = var4;
                    var7.b = var6[var19];
                    var7.e = 16 + var5;
                    (var7.t as { e: number; b: number; n: number; t: unknown[] | null }[] | null) = var21;
                    var5 = (var4 & ((1 << var20) - 1)) >> (var20 - var6[var19]);
                    var8[var19 - 1]![var5].e = var7.e;
                    var8[var19 - 1]![var5].b = var7.b;
                    var8[var19 - 1]![var5].n = var7.n;
                    var8[var19 - 1]![var5].t = var7.t;
                }
            }
            var7.b = var16 - var20;
            if (var15 >= arg1) {
                var7.e = 99;
            } else if (var14[var15] < arg2) {
                var7.e = var14[var15] < 256 ? 16 : 15;
                var7.n = var14[var15++];
            } else {
                var7.e = arg4![var14[var15] - arg2];
                var7.n = arg3![var14[var15++] - arg2];
            }

            var3 = 1 << (var16 - var20);
            for (var5 = var4 >> var20; var5 < var22; var5 += var3) {
                var21![var5].e = var7.e;
                var21![var5].b = var7.b;
                var21![var5].n = var7.n;
                var21![var5].t = var7.t;
            }
            for (var5 = 1 << (var16 - 1); (var4 & var5) != 0; var5 >>= 1) {
                var4 ^= var5;
            }
            var4 ^= var5;
            while ((var4 & ((1 << var20) - 1)) != var10[var19]) {
                var20 -= var6[var19];
                var19--;
            }
        }
    }
    var1.m = var6[1];
    var1.status = var11 != 0 && var17 != 1 ? 1 : 0;
    return var1;
};

// 789 obf: g.lv.e
const method_7385 = (): number => {
    if (field_9800 == field_9799) {
        return -1;
    }
    return field_9798![field_9799++] & 255;
};

// 789 obf: g.lv.U
const method_7386 = (arg0: number): void => {
    while (field_9789 < arg0) {
        field_9788 |= method_7385() << field_9789;
        field_9789 += 8;
    }
};

// 789 obf: g.lv.y
const method_7387 = (arg0: number): number => field_9788 & field_9801[arg0];

// 789 obf: g.lv.d
const method_7388 = (arg0: number): void => {
    field_9788 >>= arg0;
    field_9789 -= arg0;
};

// 789 obf: g.lv.h
const method_7389 = (arg0: number[], arg1: number, arg2: number): number => {
    if (arg2 == 0) {
        return 0;
    }
    let var1 = 0;
    for (;;) {
        method_7386(field_9796);
        let var2 = field_9794!.list[method_7387(field_9796)] as {
            // 789 obf: g.e
            e: number;
            // 789 obf: g.b
            b: number;
            // 789 obf: g.t
            t: unknown[];
            // 789 obf: g.n
            n: number;
        };
        let var3 = var2.e;
        while (var3 > 16) {
            if (var3 == 99) {
                return -1;
            }
            method_7388(var2.b);
            var3 -= 16;
            method_7386(var3);
            var2 = var2.t[method_7387(var3)] as {
                // 789 obf: g.e
                e: number;
                // 789 obf: g.b
                b: number;
                // 789 obf: g.t
                t: unknown[];
                // 789 obf: g.n
                n: number;
            };
            var3 = var2.e;
        }
        method_7388(var2.b);
        if (var3 == 16) {
            field_9783 &= field_9774 - 1;
            arg0[arg1 + var1++] = field_9782![field_9783++] = var2.n;
            if (var1 == arg2) {
                return arg2;
            }
            continue;
        }
        if (var3 == 15) {
            break;
        }
        method_7386(var3);
        field_9792 = var2.n + method_7387(var3);
        method_7388(var3);
        method_7386(field_9797);
        var2 = field_9795.list[method_7387(field_9797)] as {
            // 789 obf: g.e
            e: number;
            // 789 obf: g.b
            b: number;
            // 789 obf: g.t
            t: unknown[];
            // 789 obf: g.n
            n: number;
        };
        var3 = var2.e;
        while (var3 > 16) {
            if (var3 == 99) {
                return -1;
            }
            method_7388(var2.b);
            var3 -= 16;
            method_7386(var3);
            var2 = var2.t[method_7387(var3)] as {
                // 789 obf: g.e
                e: number;
                // 789 obf: g.b
                b: number;
                // 789 obf: g.t
                t: unknown[];
                // 789 obf: g.n
                n: number;
            };
            var3 = var2.e;
        }
        method_7388(var2.b);
        method_7386(var3);
        field_9793 = field_9783 - var2.n - method_7387(var3);
        method_7388(var3);
        while (field_9792 > 0 && var1 < arg2) {
            field_9792--;
            field_9793 &= field_9774 - 1;
            field_9783 &= field_9774 - 1;
            arg0[arg1 + var1++] = field_9782![field_9783++] = field_9782![field_9793++];
        }
        if (var1 == arg2) {
            return arg2;
        }
    }
    field_9790 = -1;
    return var1;
};

// 789 obf: g.lv.z
const method_7390 = (arg0: number[], arg1: number, arg2: number): number => {
    let var1 = field_9789 & 7;
    method_7388(var1);
    method_7386(16);
    var1 = method_7387(16);
    method_7388(16);
    method_7386(16);
    if (var1 != (~field_9788 & 65535)) {
        return -1;
    }
    method_7388(16);
    field_9792 = var1;
    var1 = 0;
    while (field_9792 > 0 && var1 < arg2) {
        field_9792--;
        field_9783 &= field_9774 - 1;
        method_7386(8);
        arg0[arg1 + var1++] = field_9782![field_9783++] = method_7387(8);
        method_7388(8);
    }
    if (field_9792 == 0) {
        field_9790 = -1;
    }
    return var1;
};

// 789 obf: g.lv.K
const method_7391 = (arg0: number[], arg1: number, arg2: number): number => {
    if (field_9784 == null) {
        let var1: number;
        const var2 = new Array<number>(288);

        for (var1 = 0; var1 < 144; var1++) {
            var2[var1] = 8;
        }
        for (; var1 < 256; var1++) {
            var2[var1] = 9;
        }
        for (; var1 < 280; var1++) {
            var2[var1] = 7;
        }
        for (; var1 < 288; var1++) {
            var2[var1] = 8;
        }
        field_9786 = 7;
        let var3:
            | {
                  // 789 obf: g.status
                  status: number;
                  // 789 obf: g.root
                  root: unknown;
                  // 789 obf: g.m
                  m: number;
              }
            | undefined = method_7384(var2, 288, 257, field_9802, field_9803, field_9786);
        if (var3!.status != 0) {
            return -1;
        }
        field_9784 = var3!.root;
        field_9786 = var3!.m;
        for (var1 = 0; var1 < 30; var1++) {
            var2[var1] = 5;
        }
        field_9787 = 5;
        var3 = method_7384(var2, 30, 0, field_9804, field_9805, field_9787);
        if (var3!.status > 1) {
            field_9784 = null;
            return -1;
        }
        field_9785 = var3!.root;
        field_9787 = var3!.m;
    }
    field_9794 = field_9784 as {
        // 789 obf: g.list
        list: { b: number; n: number }[];
    } | null;
    field_9795 = field_9785 as {
        // 789 obf: g.list
        list: unknown[];
    };
    field_9796 = field_9786;
    field_9797 = field_9787;
    return method_7389(arg0, arg1, arg2);
};

// 789 obf: g.lv.D
const method_7392 = (arg0: number[], arg1: number, arg2: number): number => {
    let var1: number;
    let var2: number;
    let var3: number;

    const var4 = new Array<number>(316);

    for (var1 = 0; var1 < var4.length; var1++) {
        var4[var1] = 0;
    }
    method_7386(5);
    const var5 = 257 + method_7387(5);
    method_7388(5);
    method_7386(5);
    const var6 = 1 + method_7387(5);
    method_7388(5);
    method_7386(4);
    const var7 = 4 + method_7387(4);
    method_7388(4);
    if (var5 > 286 || var6 > 30) {
        return -1;
    }
    for (var2 = 0; var2 < var7; var2++) {
        method_7386(3);
        var4[field_9806[var2]] = method_7387(3);
        method_7388(3);
    }
    for (; var2 < 19; var2++) {
        var4[field_9806[var2]] = 0;
    }
    field_9796 = 7;
    let var8:
        | {
              // 789 obf: g.status
              status: number;
              // 789 obf: g.root
              root: unknown;
              // 789 obf: g.m
              m: number;
          }
        | undefined = method_7384(var4, 19, 19, null, null, field_9796);
    if (var8!.status != 0) {
        return -1;
    }
    field_9794 = var8!.root as {
        // 789 obf: g.list
        list: { b: number; n: number }[];
    } | null;
    field_9796 = var8!.m;
    const var9 = var5 + var6;
    var1 = var3 = 0;
    while (var1 < var9) {
        method_7386(field_9796);
        const var10: {
            // 789 obf: g.b
            b: number;
            // 789 obf: g.n
            n: number;
        } = field_9794!.list[method_7387(field_9796)];
        var2 = var10.b;
        method_7388(var2);
        var2 = var10.n;
        if (var2 < 16) {
            var4[var1++] = var3 = var2;
        } else if (var2 == 16) {
            method_7386(2);
            var2 = 3 + method_7387(2);
            method_7388(2);
            if (var1 + var2 > var9) {
                return -1;
            }
            while (var2-- > 0) {
                var4[var1++] = var3;
            }
        } else if (var2 == 17) {
            method_7386(3);
            var2 = 3 + method_7387(3);
            method_7388(3);
            if (var1 + var2 > var9) {
                return -1;
            }
            while (var2-- > 0) {
                var4[var1++] = 0;
            }
            var3 = 0;
        } else {
            method_7386(7);
            var2 = 11 + method_7387(7);
            method_7388(7);
            if (var1 + var2 > var9) {
                return -1;
            }
            while (var2-- > 0) {
                var4[var1++] = 0;
            }
            var3 = 0;
        }
    }
    field_9796 = field_9778;
    var8 = method_7384(var4, var5, 257, field_9802, field_9803, field_9796);
    if (field_9796 == 0) {
        var8!.status = 1;
    }
    if (var8!.status != 0) {
        if (var8!.status == 1) {
        }
        return -1;
    }
    field_9794 = var8!.root as {
        // 789 obf: g.list
        list: { b: number; n: number }[];
    } | null;
    field_9796 = var8!.m;
    for (var1 = 0; var1 < var6; var1++) {
        var4[var1] = var4[var1 + var5];
    }
    field_9797 = field_9779;
    var8 = method_7384(var4, var6, 0, field_9804, field_9805, field_9797);
    field_9795 = var8!.root as {
        // 789 obf: g.list
        list: unknown[];
    };
    field_9797 = var8!.m;
    if (field_9797 == 0 && var5 > 257) {
        return -1;
    }
    if (var8!.status == 1) {
    }
    if (var8!.status != 0) {
        return -1;
    }
    return method_7389(arg0, arg1, arg2);
};

// 789 obf: g.lv.P
method_7381 = (): void => {
    if (field_9782 === null) {
        field_9782 = new Uint8Array(new ArrayBuffer(2 * field_9774));
    }
    field_9783 = 0;
    field_9788 = 0;
    field_9789 = 0;
    field_9790 = -1;
    field_9791 = false;
    field_9792 = field_9793 = 0;
    field_9794 = null;
};

// 789 obf: g.lv.H
method_7382 = (arg0: number[], arg1: number, arg2: number): number => {
    let var2: number;
    let var1 = 0;
    while (var1 < arg2) {
        if (field_9791 && field_9790 == -1) {
            return var1;
        }
        if (field_9792 > 0) {
            if (field_9790 != field_9775) {
                while (field_9792 > 0 && var1 < arg2) {
                    field_9792--;
                    field_9793 &= field_9774 - 1;
                    field_9783 &= field_9774 - 1;
                    arg0[arg1 + var1++] = field_9782![field_9783++] = field_9782![field_9793++];
                }
            } else {
                while (field_9792 > 0 && var1 < arg2) {
                    field_9792--;
                    field_9783 &= field_9774 - 1;
                    method_7386(8);
                    arg0[arg1 + var1++] = field_9782![field_9783++] = method_7387(8);
                    method_7388(8);
                }
                if (field_9792 == 0) {
                    field_9790 = -1;
                }
            }
            if (var1 == arg2) {
                return var1;
            }
        }
        if (field_9790 == -1) {
            if (field_9791) {
                break;
            }
            method_7386(1);
            if (method_7387(1) != 0) {
                field_9791 = true;
            }
            method_7388(1);
            method_7386(2);
            field_9790 = method_7387(2);
            method_7388(2);
            field_9794 = null;
            field_9792 = 0;
        }
        const selector = field_9790;
        if (selector === 0) {
            var2 = method_7390(arg0, arg1 + var1, arg2 - var1);
        } else if (selector === 1) {
            if (field_9794 != null) {
                var2 = method_7389(arg0, arg1 + var1, arg2 - var1);
            } else {
                var2 = method_7391(arg0, arg1 + var1, arg2 - var1);
            }
        } else if (selector === 2) {
            if (field_9794 != null) {
                var2 = method_7389(arg0, arg1 + var1, arg2 - var1);
            } else {
                var2 = method_7392(arg0, arg1 + var1, arg2 - var1);
            }
        } else {
            var2 = -1;
        }
        if (var2 == -1) {
            if (field_9791) {
                return 0;
            }
            return -1;
        }
        var1 += var2;
    }
    return var1;
};
