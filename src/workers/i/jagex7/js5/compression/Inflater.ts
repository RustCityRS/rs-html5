// 855 obf: i.ug.P
let method_7518: () => void;
// 855 obf: i.ug.H
let method_7519: (arg0: number[], arg1: number, arg2: number) => number;

// 855 obf: i.ug.q
const field_9959 = 32768;
// 855 obf: i.ug.A
const field_9960 = 0;
// 855 obf: i.ug.I
const field_9961 = 1;
// 855 obf: i.ug.j
const field_9962 = 2;
// 855 obf: i.ug.V
const field_9963 = 9;
// 855 obf: i.ug.i
const field_9964 = 6;
// 855 obf: i.ug.x
const field_9965 = 32768;
// 855 obf: i.ug.a
const field_9966 = 64;
// 855 obf: i.ug.F
let field_9967: Uint8Array | null = null;
// 855 obf: i.ug.m
let field_9968: number;
// 855 obf: i.ug.S
let field_9969: unknown = null;
// 855 obf: i.ug.b
let field_9970: unknown;
// 855 obf: i.ug.M
let field_9971: number;
let field_9972: number;
// 855 obf: i.ug.v
let field_9973: number;
// 855 obf: i.ug.u
let field_9974: number;
// 855 obf: i.ug.X
let field_9975: number;
// 855 obf: i.ug.O
let field_9976: boolean;
// 855 obf: i.ug.W
let field_9977: number;
// 855 obf: i.ug.B
let field_9978: number;
// 855 obf: i.ug.o
let field_9979: {
    // 855 obf: i.list
    list: { b: number; n: number }[];
} | null;
let field_9980: {
    // 855 obf: i.list
    list: unknown[];
};
// 855 obf: i.ug.g
let field_9981: number;
let field_9982: number;
// 855 obf: i.ug.E
let field_9983: Uint8Array | null;
// 855 obf: i.ug.G
let field_9984: number;
// 855 obf: i.ug.t
let field_9985: number;
// 855 obf: i.ug.R
const field_9986 = new Array<number>(0, 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047, 4095, 8191, 16383, 32767, 65535);
// 855 obf: i.ug.c
const field_9987 = new Array<number>(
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
// 855 obf: i.ug.L
const field_9988 = new Array<number>(0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 99, 99);
// 855 obf: i.ug.J
const field_9989 = new Array<number>(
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
// 855 obf: i.ug.C
const field_9990 = new Array<number>(0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13);
// 855 obf: i.ug.s
const field_9991 = new Array<number>(16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15);
// 855 obf: i.ug.N
// 855 obf: i.ug
export class Inflater {
    private constructor() {}

    // 855 obf: i.ug.U
    // 855 obf: i.ug._cyg
    static inflate(arg0: ArrayBuffer, arg1: ArrayBuffer, arg2: number): void {
        method_7518();
        field_9983 = new Uint8Array(arg1);
        field_9984 = arg2;
        if (field_9983[arg2] != 31 || field_9983[arg2 + 1] != 139) {
            throw new Error('853 ');
        }
        field_9984 += 10;
        field_9985 = arg1.byteLength - 4;
        const var1 = new Array<number>(1024);
        const var2 = new Uint8Array(arg0);
        let var3 = method_7519(var1, 0, var1.length);
        let var4 = 0;
        let var5 = 0;
        while (var3 > 0) {
            for (var4 = 0; var4 < var3; var4++) {
                var2[var5++] = var1[var4];
            }
            var3 = method_7519(var1, 0, var1.length);
        }
        field_9983 = null;
    }
}

// 855 obf: i.ug.n
const method_7521 = (arg0: number[], arg1: number, arg2: number, arg3: number[] | null, arg4: number[] | null, arg5: number) => {
    const var1 = {
        field_9837: 16,
        field_9838: 288,
        status: 0,
        root: null,
        m: 0
    };

    const var2 = new Array<number>(var1.field_9837 + 1);

    let var3: number;

    let var4: number;
    let var5: number;

    const var6 = new Array<number>(var1.field_9837 + 1);

    const var7 = {
        e: 0,
        b: 0,
        n: 0,
        t: null
    };
    const var8 = new Array<
        { e: number; b: number; n: number; t: { e: number; b: number; n: number; t: unknown[] | null }[] | null }[] | null
    >(var1.field_9837);
    const var9 = new Array<number>(var1.field_9838);

    const var10 = new Array<number>(var1.field_9837 + 1);

    let var11: number;

    let var12: {
        // 855 obf: i.next
        next: { next: null; list: null } | null;
        // 855 obf: i.list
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
    const var13 = arg1 > 256 ? arg0[256] : var1.field_9837;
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
    for (var5 = 1; var5 <= var1.field_9837; var5++) {
        if (var2[var5] != 0) {
            break;
        }
    }
    let var16 = var5;
    if (arg5 < var5) {
        arg5 = var5;
    }
    for (var4 = var1.field_9837; var4 != 0; var4--) {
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

// 855 obf: i.ug.e
const method_7522 = (): number => {
    if (field_9985 == field_9984) {
        return -1;
    }
    return field_9983![field_9984++] & 255;
};

// 855 obf: i.ug.T
const method_7523 = (arg0: number): void => {
    while (field_9974 < arg0) {
        field_9973 |= method_7522() << field_9974;
        field_9974 += 8;
    }
};

// 855 obf: i.ug.y
const method_7524 = (arg0: number): number => field_9973 & field_9986[arg0];

// 855 obf: i.ug.d
const method_7525 = (arg0: number): void => {
    field_9973 >>= arg0;
    field_9974 -= arg0;
};

// 855 obf: i.ug.h
const method_7526 = (arg0: number[], arg1: number, arg2: number): number => {
    if (arg2 == 0) {
        return 0;
    }
    let var1 = 0;
    for (;;) {
        method_7523(field_9981);
        let var2 = field_9979!.list[method_7524(field_9981)] as {
            // 855 obf: i.e
            e: number;
            // 855 obf: i.b
            b: number;
            // 855 obf: i.t
            t: unknown[];
            // 855 obf: i.n
            n: number;
        };
        let var3 = var2.e;
        while (var3 > 16) {
            if (var3 == 99) {
                return -1;
            }
            method_7525(var2.b);
            var3 -= 16;
            method_7523(var3);
            var2 = var2.t[method_7524(var3)] as {
                // 855 obf: i.e
                e: number;
                // 855 obf: i.b
                b: number;
                // 855 obf: i.t
                t: unknown[];
                // 855 obf: i.n
                n: number;
            };
            var3 = var2.e;
        }
        method_7525(var2.b);
        if (var3 == 16) {
            field_9968 &= field_9959 - 1;
            arg0[arg1 + var1++] = field_9967![field_9968++] = var2.n;
            if (var1 == arg2) {
                return arg2;
            }
            continue;
        }
        if (var3 == 15) {
            break;
        }
        method_7523(var3);
        field_9977 = var2.n + method_7524(var3);
        method_7525(var3);
        method_7523(field_9982);
        var2 = field_9980.list[method_7524(field_9982)] as {
            // 855 obf: i.e
            e: number;
            // 855 obf: i.b
            b: number;
            // 855 obf: i.t
            t: unknown[];
            // 855 obf: i.n
            n: number;
        };
        var3 = var2.e;
        while (var3 > 16) {
            if (var3 == 99) {
                return -1;
            }
            method_7525(var2.b);
            var3 -= 16;
            method_7523(var3);
            var2 = var2.t[method_7524(var3)] as {
                // 855 obf: i.e
                e: number;
                // 855 obf: i.b
                b: number;
                // 855 obf: i.t
                t: unknown[];
                // 855 obf: i.n
                n: number;
            };
            var3 = var2.e;
        }
        method_7525(var2.b);
        method_7523(var3);
        field_9978 = field_9968 - var2.n - method_7524(var3);
        method_7525(var3);
        while (field_9977 > 0 && var1 < arg2) {
            field_9977--;
            field_9978 &= field_9959 - 1;
            field_9968 &= field_9959 - 1;
            arg0[arg1 + var1++] = field_9967![field_9968++] = field_9967![field_9978++];
        }
        if (var1 == arg2) {
            return arg2;
        }
    }
    field_9975 = -1;
    return var1;
};

// 855 obf: i.ug.z
const method_7527 = (arg0: number[], arg1: number, arg2: number): number => {
    let var1 = field_9974 & 7;
    method_7525(var1);
    method_7523(16);
    var1 = method_7524(16);
    method_7525(16);
    method_7523(16);
    if (var1 != (~field_9973 & 65535)) {
        return -1;
    }
    method_7525(16);
    field_9977 = var1;
    var1 = 0;
    while (field_9977 > 0 && var1 < arg2) {
        field_9977--;
        field_9968 &= field_9959 - 1;
        method_7523(8);
        arg0[arg1 + var1++] = field_9967![field_9968++] = method_7524(8);
        method_7525(8);
    }
    if (field_9977 == 0) {
        field_9975 = -1;
    }
    return var1;
};

// 855 obf: i.ug.K
const method_7528 = (arg0: number[], arg1: number, arg2: number): number => {
    if (field_9969 == null) {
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
        field_9971 = 7;
        let var3:
            | {
                  // 855 obf: i.status
                  status: number;
                  // 855 obf: i.root
                  root: unknown;
                  // 855 obf: i.m
                  m: number;
              }
            | undefined = method_7521(var2, 288, 257, field_9987, field_9988, field_9971);
        if (var3!.status != 0) {
            return -1;
        }
        field_9969 = var3!.root;
        field_9971 = var3!.m;
        for (var1 = 0; var1 < 30; var1++) {
            var2[var1] = 5;
        }
        field_9972 = 5;
        var3 = method_7521(var2, 30, 0, field_9989, field_9990, field_9972);
        if (var3!.status > 1) {
            field_9969 = null;
            return -1;
        }
        field_9970 = var3!.root;
        field_9972 = var3!.m;
    }
    field_9979 = field_9969 as {
        // 855 obf: i.list
        list: { b: number; n: number }[];
    } | null;
    field_9980 = field_9970 as {
        // 855 obf: i.list
        list: unknown[];
    };
    field_9981 = field_9971;
    field_9982 = field_9972;
    return method_7526(arg0, arg1, arg2);
};

// 855 obf: i.ug.D
const method_7529 = (arg0: number[], arg1: number, arg2: number): number => {
    let var1: number;
    let var2: number;
    let var3: number;

    const var4 = new Array<number>(316);

    for (var1 = 0; var1 < var4.length; var1++) {
        var4[var1] = 0;
    }
    method_7523(5);
    const var5 = 257 + method_7524(5);
    method_7525(5);
    method_7523(5);
    const var6 = 1 + method_7524(5);
    method_7525(5);
    method_7523(4);
    const var7 = 4 + method_7524(4);
    method_7525(4);
    if (var5 > 286 || var6 > 30) {
        return -1;
    }
    for (var2 = 0; var2 < var7; var2++) {
        method_7523(3);
        var4[field_9991[var2]] = method_7524(3);
        method_7525(3);
    }
    for (; var2 < 19; var2++) {
        var4[field_9991[var2]] = 0;
    }
    field_9981 = 7;
    let var8:
        | {
              // 855 obf: i.status
              status: number;
              // 855 obf: i.root
              root: unknown;
              // 855 obf: i.m
              m: number;
          }
        | undefined = method_7521(var4, 19, 19, null, null, field_9981);
    if (var8!.status != 0) {
        return -1;
    }
    field_9979 = var8!.root as {
        // 855 obf: i.list
        list: { b: number; n: number }[];
    } | null;
    field_9981 = var8!.m;
    const var9 = var5 + var6;
    var1 = var3 = 0;
    while (var1 < var9) {
        method_7523(field_9981);
        const var10: {
            // 855 obf: i.b
            b: number;
            // 855 obf: i.n
            n: number;
        } = field_9979!.list[method_7524(field_9981)];
        var2 = var10.b;
        method_7525(var2);
        var2 = var10.n;
        if (var2 < 16) {
            var4[var1++] = var3 = var2;
        } else if (var2 == 16) {
            method_7523(2);
            var2 = 3 + method_7524(2);
            method_7525(2);
            if (var1 + var2 > var9) {
                return -1;
            }
            while (var2-- > 0) {
                var4[var1++] = var3;
            }
        } else if (var2 == 17) {
            method_7523(3);
            var2 = 3 + method_7524(3);
            method_7525(3);
            if (var1 + var2 > var9) {
                return -1;
            }
            while (var2-- > 0) {
                var4[var1++] = 0;
            }
            var3 = 0;
        } else {
            method_7523(7);
            var2 = 11 + method_7524(7);
            method_7525(7);
            if (var1 + var2 > var9) {
                return -1;
            }
            while (var2-- > 0) {
                var4[var1++] = 0;
            }
            var3 = 0;
        }
    }
    field_9981 = field_9963;
    var8 = method_7521(var4, var5, 257, field_9987, field_9988, field_9981);
    if (field_9981 == 0) {
        var8!.status = 1;
    }
    if (var8!.status != 0) {
        if (var8!.status == 1) {
        }
        return -1;
    }
    field_9979 = var8!.root as {
        // 855 obf: i.list
        list: { b: number; n: number }[];
    } | null;
    field_9981 = var8!.m;
    for (var1 = 0; var1 < var6; var1++) {
        var4[var1] = var4[var1 + var5];
    }
    field_9982 = field_9964;
    var8 = method_7521(var4, var6, 0, field_9989, field_9990, field_9982);
    field_9980 = var8!.root as {
        // 855 obf: i.list
        list: unknown[];
    };
    field_9982 = var8!.m;
    if (field_9982 == 0 && var5 > 257) {
        return -1;
    }
    if (var8!.status == 1) {
    }
    if (var8!.status != 0) {
        return -1;
    }
    return method_7526(arg0, arg1, arg2);
};

// 855 obf: i.ug.P
method_7518 = (): void => {
    if (field_9967 === null) {
        field_9967 = new Uint8Array(new ArrayBuffer(2 * field_9959));
    }
    field_9968 = 0;
    field_9973 = 0;
    field_9974 = 0;
    field_9975 = -1;
    field_9976 = false;
    field_9977 = field_9978 = 0;
    field_9979 = null;
};

// 855 obf: i.ug.H
method_7519 = (arg0: number[], arg1: number, arg2: number): number => {
    let var2: number;
    let var1 = 0;
    while (var1 < arg2) {
        if (field_9976 && field_9975 == -1) {
            return var1;
        }
        if (field_9977 > 0) {
            if (field_9975 != field_9960) {
                while (field_9977 > 0 && var1 < arg2) {
                    field_9977--;
                    field_9978 &= field_9959 - 1;
                    field_9968 &= field_9959 - 1;
                    arg0[arg1 + var1++] = field_9967![field_9968++] = field_9967![field_9978++];
                }
            } else {
                while (field_9977 > 0 && var1 < arg2) {
                    field_9977--;
                    field_9968 &= field_9959 - 1;
                    method_7523(8);
                    arg0[arg1 + var1++] = field_9967![field_9968++] = method_7524(8);
                    method_7525(8);
                }
                if (field_9977 == 0) {
                    field_9975 = -1;
                }
            }
            if (var1 == arg2) {
                return var1;
            }
        }
        if (field_9975 == -1) {
            if (field_9976) {
                break;
            }
            method_7523(1);
            if (method_7524(1) != 0) {
                field_9976 = true;
            }
            method_7525(1);
            method_7523(2);
            field_9975 = method_7524(2);
            method_7525(2);
            field_9979 = null;
            field_9977 = 0;
        }
        const selector = field_9975;
        if (selector === 0) {
            var2 = method_7527(arg0, arg1 + var1, arg2 - var1);
        } else if (selector === 1) {
            if (field_9979 != null) {
                var2 = method_7526(arg0, arg1 + var1, arg2 - var1);
            } else {
                var2 = method_7528(arg0, arg1 + var1, arg2 - var1);
            }
        } else if (selector === 2) {
            if (field_9979 != null) {
                var2 = method_7526(arg0, arg1 + var1, arg2 - var1);
            } else {
                var2 = method_7529(arg0, arg1 + var1, arg2 - var1);
            }
        } else {
            var2 = -1;
        }
        if (var2 == -1) {
            if (field_9976) {
                return 0;
            }
            return -1;
        }
        var1 += var2;
    }
    return var1;
};
