// 831 obf: h.wo.Q
let method_7500: () => void;
// 831 obf: h.wo.H
let method_7501: (arg0: number[], arg1: number, arg2: number) => number;

// 831 obf: h.wo.q
const field_10014 = 32768;
// 831 obf: h.wo.A
const field_10015 = 0;
// 831 obf: h.wo.I
const field_10016 = 1;
// 831 obf: h.wo.j
const field_10017 = 2;
// 831 obf: h.wo.V
const field_10018 = 9;
// 831 obf: h.wo.i
const field_10019 = 6;
// 831 obf: h.wo.x
const field_10020 = 32768;
// 831 obf: h.wo.a
const field_10021 = 64;
// 831 obf: h.wo.F
let field_10022: Uint8Array | null = null;
// 831 obf: h.wo.m
let field_10023: number;
// 831 obf: h.wo.T
let field_10024: unknown = null;
// 831 obf: h.wo.b
let field_10025: unknown;
// 831 obf: h.wo.M
let field_10026: number;
let field_10027: number;
// 831 obf: h.wo.v
let field_10028: number;
// 831 obf: h.wo.u
let field_10029: number;
// 831 obf: h.wo.X
let field_10030: number;
// 831 obf: h.wo.P
let field_10031: boolean;
// 831 obf: h.wo.W
let field_10032: number;
// 831 obf: h.wo.B
let field_10033: number;
// 831 obf: h.wo.o
let field_10034: {
    // 831 obf: h.list
    list: { b: number; n: number }[];
} | null;
let field_10035: {
    // 831 obf: h.list
    list: unknown[];
};
// 831 obf: h.wo.g
let field_10036: number;
let field_10037: number;
// 831 obf: h.wo.E
let field_10038: Uint8Array | null;
// 831 obf: h.wo.G
let field_10039: number;
// 831 obf: h.wo.t
let field_10040: number;
// 831 obf: h.wo.S
const field_10041 = new Array<number>(0, 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047, 4095, 8191, 16383, 32767, 65535);
// 831 obf: h.wo.c
const field_10042 = new Array<number>(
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
// 831 obf: h.wo.L
const field_10043 = new Array<number>(0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 99, 99);
// 831 obf: h.wo.J
const field_10044 = new Array<number>(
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
// 831 obf: h.wo.C
const field_10045 = new Array<number>(0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13);
// 831 obf: h.wo.s
const field_10046 = new Array<number>(16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15);
// 831 obf: h.wo.N
// 831 obf: h.wo
export class Inflater {
    private constructor() {}

    // 831 obf: h.wo.O
    // 831 obf: h.wo._cyt
    static inflate(arg0: ArrayBuffer, arg1: ArrayBuffer, arg2: number): void {
        method_7500();
        field_10038 = new Uint8Array(arg1);
        field_10039 = arg2;
        if (field_10038[arg2] != 31 || field_10038[arg2 + 1] != 139) {
            throw new Error('67 ');
        }
        field_10039 += 10;
        field_10040 = arg1.byteLength - 4;
        const var1 = new Array<number>(1024);
        const var2 = new Uint8Array(arg0);
        let var3 = method_7501(var1, 0, var1.length);
        let var4 = 0;
        let var5 = 0;
        while (var3 > 0) {
            for (var4 = 0; var4 < var3; var4++) {
                var2[var5++] = var1[var4];
            }
            var3 = method_7501(var1, 0, var1.length);
        }
        field_10038 = null;
    }
}

// 831 obf: h.wo.n
const method_7503 = (arg0: number[], arg1: number, arg2: number, arg3: number[] | null, arg4: number[] | null, arg5: number) => {
    const var1 = {
        field_9845: 16,
        field_9846: 288,
        status: 0,
        root: null,
        m: 0
    };

    const var2 = new Array<number>(var1.field_9845 + 1);

    let var3: number;

    let var4: number;
    let var5: number;

    const var6 = new Array<number>(var1.field_9845 + 1);

    const var7 = {
        e: 0,
        b: 0,
        n: 0,
        t: null
    };
    const var8 = new Array<
        { e: number; b: number; n: number; t: { e: number; b: number; n: number; t: unknown[] | null }[] | null }[] | null
    >(var1.field_9845);
    const var9 = new Array<number>(var1.field_9846);

    const var10 = new Array<number>(var1.field_9845 + 1);

    let var11: number;

    let var12: {
        // 831 obf: h.next
        next: { next: null; list: null } | null;
        // 831 obf: h.list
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
    const var13 = arg1 > 256 ? arg0[256] : var1.field_9845;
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
    for (var5 = 1; var5 <= var1.field_9845; var5++) {
        if (var2[var5] != 0) {
            break;
        }
    }
    let var16 = var5;
    if (arg5 < var5) {
        arg5 = var5;
    }
    for (var4 = var1.field_9845; var4 != 0; var4--) {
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

// 831 obf: h.wo.e
const method_7504 = (): number => {
    if (field_10040 == field_10039) {
        return -1;
    }
    return field_10038![field_10039++] & 255;
};

// 831 obf: h.wo.U
const method_7505 = (arg0: number): void => {
    while (field_10029 < arg0) {
        field_10028 |= method_7504() << field_10029;
        field_10029 += 8;
    }
};

// 831 obf: h.wo.y
const method_7506 = (arg0: number): number => field_10028 & field_10041[arg0];

// 831 obf: h.wo.d
const method_7507 = (arg0: number): void => {
    field_10028 >>= arg0;
    field_10029 -= arg0;
};

// 831 obf: h.wo.h
const method_7508 = (arg0: number[], arg1: number, arg2: number): number => {
    if (arg2 == 0) {
        return 0;
    }
    let var1 = 0;
    for (;;) {
        method_7505(field_10036);
        let var2 = field_10034!.list[method_7506(field_10036)] as {
            // 831 obf: h.e
            e: number;
            // 831 obf: h.b
            b: number;
            // 831 obf: h.t
            t: unknown[];
            // 831 obf: h.n
            n: number;
        };
        let var3 = var2.e;
        while (var3 > 16) {
            if (var3 == 99) {
                return -1;
            }
            method_7507(var2.b);
            var3 -= 16;
            method_7505(var3);
            var2 = var2.t[method_7506(var3)] as {
                // 831 obf: h.e
                e: number;
                // 831 obf: h.b
                b: number;
                // 831 obf: h.t
                t: unknown[];
                // 831 obf: h.n
                n: number;
            };
            var3 = var2.e;
        }
        method_7507(var2.b);
        if (var3 == 16) {
            field_10023 &= field_10014 - 1;
            arg0[arg1 + var1++] = field_10022![field_10023++] = var2.n;
            if (var1 == arg2) {
                return arg2;
            }
            continue;
        }
        if (var3 == 15) {
            break;
        }
        method_7505(var3);
        field_10032 = var2.n + method_7506(var3);
        method_7507(var3);
        method_7505(field_10037);
        var2 = field_10035.list[method_7506(field_10037)] as {
            // 831 obf: h.e
            e: number;
            // 831 obf: h.b
            b: number;
            // 831 obf: h.t
            t: unknown[];
            // 831 obf: h.n
            n: number;
        };
        var3 = var2.e;
        while (var3 > 16) {
            if (var3 == 99) {
                return -1;
            }
            method_7507(var2.b);
            var3 -= 16;
            method_7505(var3);
            var2 = var2.t[method_7506(var3)] as {
                // 831 obf: h.e
                e: number;
                // 831 obf: h.b
                b: number;
                // 831 obf: h.t
                t: unknown[];
                // 831 obf: h.n
                n: number;
            };
            var3 = var2.e;
        }
        method_7507(var2.b);
        method_7505(var3);
        field_10033 = field_10023 - var2.n - method_7506(var3);
        method_7507(var3);
        while (field_10032 > 0 && var1 < arg2) {
            field_10032--;
            field_10033 &= field_10014 - 1;
            field_10023 &= field_10014 - 1;
            arg0[arg1 + var1++] = field_10022![field_10023++] = field_10022![field_10033++];
        }
        if (var1 == arg2) {
            return arg2;
        }
    }
    field_10030 = -1;
    return var1;
};

// 831 obf: h.wo.z
const method_7509 = (arg0: number[], arg1: number, arg2: number): number => {
    let var1 = field_10029 & 7;
    method_7507(var1);
    method_7505(16);
    var1 = method_7506(16);
    method_7507(16);
    method_7505(16);
    if (var1 != (~field_10028 & 65535)) {
        return -1;
    }
    method_7507(16);
    field_10032 = var1;
    var1 = 0;
    while (field_10032 > 0 && var1 < arg2) {
        field_10032--;
        field_10023 &= field_10014 - 1;
        method_7505(8);
        arg0[arg1 + var1++] = field_10022![field_10023++] = method_7506(8);
        method_7507(8);
    }
    if (field_10032 == 0) {
        field_10030 = -1;
    }
    return var1;
};

// 831 obf: h.wo.K
const method_7510 = (arg0: number[], arg1: number, arg2: number): number => {
    if (field_10024 == null) {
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
        field_10026 = 7;
        let var3:
            | {
                  // 831 obf: h.status
                  status: number;
                  // 831 obf: h.root
                  root: unknown;
                  // 831 obf: h.m
                  m: number;
              }
            | undefined = method_7503(var2, 288, 257, field_10042, field_10043, field_10026);
        if (var3!.status != 0) {
            return -1;
        }
        field_10024 = var3!.root;
        field_10026 = var3!.m;
        for (var1 = 0; var1 < 30; var1++) {
            var2[var1] = 5;
        }
        field_10027 = 5;
        var3 = method_7503(var2, 30, 0, field_10044, field_10045, field_10027);
        if (var3!.status > 1) {
            field_10024 = null;
            return -1;
        }
        field_10025 = var3!.root;
        field_10027 = var3!.m;
    }
    field_10034 = field_10024 as {
        // 831 obf: h.list
        list: { b: number; n: number }[];
    } | null;
    field_10035 = field_10025 as {
        // 831 obf: h.list
        list: unknown[];
    };
    field_10036 = field_10026;
    field_10037 = field_10027;
    return method_7508(arg0, arg1, arg2);
};

// 831 obf: h.wo.D
const method_7511 = (arg0: number[], arg1: number, arg2: number): number => {
    let var1: number;
    let var2: number;
    let var3: number;

    const var4 = new Array<number>(316);

    for (var1 = 0; var1 < var4.length; var1++) {
        var4[var1] = 0;
    }
    method_7505(5);
    const var5 = 257 + method_7506(5);
    method_7507(5);
    method_7505(5);
    const var6 = 1 + method_7506(5);
    method_7507(5);
    method_7505(4);
    const var7 = 4 + method_7506(4);
    method_7507(4);
    if (var5 > 286 || var6 > 30) {
        return -1;
    }
    for (var2 = 0; var2 < var7; var2++) {
        method_7505(3);
        var4[field_10046[var2]] = method_7506(3);
        method_7507(3);
    }
    for (; var2 < 19; var2++) {
        var4[field_10046[var2]] = 0;
    }
    field_10036 = 7;
    let var8:
        | {
              // 831 obf: h.status
              status: number;
              // 831 obf: h.root
              root: unknown;
              // 831 obf: h.m
              m: number;
          }
        | undefined = method_7503(var4, 19, 19, null, null, field_10036);
    if (var8!.status != 0) {
        return -1;
    }
    field_10034 = var8!.root as {
        // 831 obf: h.list
        list: { b: number; n: number }[];
    } | null;
    field_10036 = var8!.m;
    const var9 = var5 + var6;
    var1 = var3 = 0;
    while (var1 < var9) {
        method_7505(field_10036);
        const var10: {
            // 831 obf: h.b
            b: number;
            // 831 obf: h.n
            n: number;
        } = field_10034!.list[method_7506(field_10036)];
        var2 = var10.b;
        method_7507(var2);
        var2 = var10.n;
        if (var2 < 16) {
            var4[var1++] = var3 = var2;
        } else if (var2 == 16) {
            method_7505(2);
            var2 = 3 + method_7506(2);
            method_7507(2);
            if (var1 + var2 > var9) {
                return -1;
            }
            while (var2-- > 0) {
                var4[var1++] = var3;
            }
        } else if (var2 == 17) {
            method_7505(3);
            var2 = 3 + method_7506(3);
            method_7507(3);
            if (var1 + var2 > var9) {
                return -1;
            }
            while (var2-- > 0) {
                var4[var1++] = 0;
            }
            var3 = 0;
        } else {
            method_7505(7);
            var2 = 11 + method_7506(7);
            method_7507(7);
            if (var1 + var2 > var9) {
                return -1;
            }
            while (var2-- > 0) {
                var4[var1++] = 0;
            }
            var3 = 0;
        }
    }
    field_10036 = field_10018;
    var8 = method_7503(var4, var5, 257, field_10042, field_10043, field_10036);
    if (field_10036 == 0) {
        var8!.status = 1;
    }
    if (var8!.status != 0) {
        if (var8!.status == 1) {
        }
        return -1;
    }
    field_10034 = var8!.root as {
        // 831 obf: h.list
        list: { b: number; n: number }[];
    } | null;
    field_10036 = var8!.m;
    for (var1 = 0; var1 < var6; var1++) {
        var4[var1] = var4[var1 + var5];
    }
    field_10037 = field_10019;
    var8 = method_7503(var4, var6, 0, field_10044, field_10045, field_10037);
    field_10035 = var8!.root as {
        // 831 obf: h.list
        list: unknown[];
    };
    field_10037 = var8!.m;
    if (field_10037 == 0 && var5 > 257) {
        return -1;
    }
    if (var8!.status == 1) {
    }
    if (var8!.status != 0) {
        return -1;
    }
    return method_7508(arg0, arg1, arg2);
};

// 831 obf: h.wo.Q
method_7500 = (): void => {
    if (field_10022 === null) {
        field_10022 = new Uint8Array(new ArrayBuffer(2 * field_10014));
    }
    field_10023 = 0;
    field_10028 = 0;
    field_10029 = 0;
    field_10030 = -1;
    field_10031 = false;
    field_10032 = field_10033 = 0;
    field_10034 = null;
};

// 831 obf: h.wo.H
method_7501 = (arg0: number[], arg1: number, arg2: number): number => {
    let var2: number;
    let var1 = 0;
    while (var1 < arg2) {
        if (field_10031 && field_10030 == -1) {
            return var1;
        }
        if (field_10032 > 0) {
            if (field_10030 != field_10015) {
                while (field_10032 > 0 && var1 < arg2) {
                    field_10032--;
                    field_10033 &= field_10014 - 1;
                    field_10023 &= field_10014 - 1;
                    arg0[arg1 + var1++] = field_10022![field_10023++] = field_10022![field_10033++];
                }
            } else {
                while (field_10032 > 0 && var1 < arg2) {
                    field_10032--;
                    field_10023 &= field_10014 - 1;
                    method_7505(8);
                    arg0[arg1 + var1++] = field_10022![field_10023++] = method_7506(8);
                    method_7507(8);
                }
                if (field_10032 == 0) {
                    field_10030 = -1;
                }
            }
            if (var1 == arg2) {
                return var1;
            }
        }
        if (field_10030 == -1) {
            if (field_10031) {
                break;
            }
            method_7505(1);
            if (method_7506(1) != 0) {
                field_10031 = true;
            }
            method_7507(1);
            method_7505(2);
            field_10030 = method_7506(2);
            method_7507(2);
            field_10034 = null;
            field_10032 = 0;
        }
        const selector = field_10030;
        if (selector === 0) {
            var2 = method_7509(arg0, arg1 + var1, arg2 - var1);
        } else if (selector === 1) {
            if (field_10034 != null) {
                var2 = method_7508(arg0, arg1 + var1, arg2 - var1);
            } else {
                var2 = method_7510(arg0, arg1 + var1, arg2 - var1);
            }
        } else if (selector === 2) {
            if (field_10034 != null) {
                var2 = method_7508(arg0, arg1 + var1, arg2 - var1);
            } else {
                var2 = method_7511(arg0, arg1 + var1, arg2 - var1);
            }
        } else {
            var2 = -1;
        }
        if (var2 == -1) {
            if (field_10031) {
                return 0;
            }
            return -1;
        }
        var1 += var2;
    }
    return var1;
};
