// 822 obf: i.lv.P
let method_7536: () => void;
// 822 obf: i.lv.H
let method_7537: (arg0: number[], arg1: number, arg2: number) => number;

// 822 obf: i.lv.q
const field_9995 = 32768;
// 822 obf: i.lv.A
const field_9996 = 0;
// 822 obf: i.lv.I
const field_9997 = 1;
// 822 obf: i.lv.j
const field_9998 = 2;
// 822 obf: i.lv.V
const field_9999 = 9;
// 822 obf: i.lv.i
const field_10000 = 6;
// 822 obf: i.lv.x
const field_10001 = 32768;
// 822 obf: i.lv.a
const field_10002 = 64;
// 822 obf: i.lv.F
let field_10003: Uint8Array | null = null;
// 822 obf: i.lv.m
let field_10004: number;
// 822 obf: i.lv.T
let field_10005: unknown = null;
// 822 obf: i.lv.b
let field_10006: unknown;
// 822 obf: i.lv.M
let field_10007: number;
let field_10008: number;
// 822 obf: i.lv.v
let field_10009: number;
// 822 obf: i.lv.u
let field_10010: number;
// 822 obf: i.lv.X
let field_10011: number;
// 822 obf: i.lv.O
let field_10012: boolean;
// 822 obf: i.lv.W
let field_10013: number;
// 822 obf: i.lv.B
let field_10014: number;
// 822 obf: i.lv.o
let field_10015: {
    // 822 obf: i.list
    list: { b: number; n: number }[];
} | null;
let field_10016: {
    // 822 obf: i.list
    list: unknown[];
};
// 822 obf: i.lv.g
let field_10017: number;
let field_10018: number;
// 822 obf: i.lv.E
let field_10019: Uint8Array | null;
// 822 obf: i.lv.G
let field_10020: number;
// 822 obf: i.lv.t
let field_10021: number;
// 822 obf: i.lv.R
const field_10022 = new Array<number>(0, 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047, 4095, 8191, 16383, 32767, 65535);
// 822 obf: i.lv.c
const field_10023 = new Array<number>(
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
// 822 obf: i.lv.L
const field_10024 = new Array<number>(0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 99, 99);
// 822 obf: i.lv.J
const field_10025 = new Array<number>(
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
// 822 obf: i.lv.C
const field_10026 = new Array<number>(0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13);
// 822 obf: i.lv.s
const field_10027 = new Array<number>(16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15);
// 822 obf: i.lv.N
// 822 obf: i.lv
export class Inflater {
    private constructor() {}

    // 822 obf: i.lv.S
    // 822 obf: i.lv._cyl
    static inflate(arg0: ArrayBuffer, arg1: ArrayBuffer, arg2: number): void {
        method_7536();
        field_10019 = new Uint8Array(arg1);
        field_10020 = arg2;
        if (field_10019[arg2] != 31 || field_10019[arg2 + 1] != 139) {
            throw new Error('804 ');
        }
        field_10020 += 10;
        field_10021 = arg1.byteLength - 4;
        const var1 = new Array<number>(1024);
        const var2 = new Uint8Array(arg0);
        let var3 = method_7537(var1, 0, var1.length);
        let var4 = 0;
        let var5 = 0;
        while (var3 > 0) {
            for (var4 = 0; var4 < var3; var4++) {
                var2[var5++] = var1[var4];
            }
            var3 = method_7537(var1, 0, var1.length);
        }
        field_10019 = null;
    }
}

// 822 obf: i.lv.n
const method_7539 = (arg0: number[], arg1: number, arg2: number, arg3: number[] | null, arg4: number[] | null, arg5: number) => {
    const var1 = {
        field_9868: 16,
        field_9869: 288,
        status: 0,
        root: null,
        m: 0
    };

    const var2 = new Array<number>(var1.field_9868 + 1);

    let var3: number;

    let var4: number;
    let var5: number;

    const var6 = new Array<number>(var1.field_9868 + 1);

    const var7 = {
        e: 0,
        b: 0,
        n: 0,
        t: null
    };
    const var8 = new Array<
        { e: number; b: number; n: number; t: { e: number; b: number; n: number; t: unknown[] | null }[] | null }[] | null
    >(var1.field_9868);
    const var9 = new Array<number>(var1.field_9869);

    const var10 = new Array<number>(var1.field_9868 + 1);

    let var11: number;

    let var12: {
        // 822 obf: i.next
        next: { next: null; list: null } | null;
        // 822 obf: i.list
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
    const var13 = arg1 > 256 ? arg0[256] : var1.field_9868;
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
    for (var5 = 1; var5 <= var1.field_9868; var5++) {
        if (var2[var5] != 0) {
            break;
        }
    }
    let var16 = var5;
    if (arg5 < var5) {
        arg5 = var5;
    }
    for (var4 = var1.field_9868; var4 != 0; var4--) {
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

// 822 obf: i.lv.e
const method_7540 = (): number => {
    if (field_10021 == field_10020) {
        return -1;
    }
    return field_10019![field_10020++] & 255;
};

// 822 obf: i.lv.U
const method_7541 = (arg0: number): void => {
    while (field_10010 < arg0) {
        field_10009 |= method_7540() << field_10010;
        field_10010 += 8;
    }
};

// 822 obf: i.lv.y
const method_7542 = (arg0: number): number => field_10009 & field_10022[arg0];

// 822 obf: i.lv.d
const method_7543 = (arg0: number): void => {
    field_10009 >>= arg0;
    field_10010 -= arg0;
};

// 822 obf: i.lv.h
const method_7544 = (arg0: number[], arg1: number, arg2: number): number => {
    if (arg2 == 0) {
        return 0;
    }
    let var1 = 0;
    for (;;) {
        method_7541(field_10017);
        let var2 = field_10015!.list[method_7542(field_10017)] as {
            // 822 obf: i.e
            e: number;
            // 822 obf: i.b
            b: number;
            // 822 obf: i.t
            t: unknown[];
            // 822 obf: i.n
            n: number;
        };
        let var3 = var2.e;
        while (var3 > 16) {
            if (var3 == 99) {
                return -1;
            }
            method_7543(var2.b);
            var3 -= 16;
            method_7541(var3);
            var2 = var2.t[method_7542(var3)] as {
                // 822 obf: i.e
                e: number;
                // 822 obf: i.b
                b: number;
                // 822 obf: i.t
                t: unknown[];
                // 822 obf: i.n
                n: number;
            };
            var3 = var2.e;
        }
        method_7543(var2.b);
        if (var3 == 16) {
            field_10004 &= field_9995 - 1;
            arg0[arg1 + var1++] = field_10003![field_10004++] = var2.n;
            if (var1 == arg2) {
                return arg2;
            }
            continue;
        }
        if (var3 == 15) {
            break;
        }
        method_7541(var3);
        field_10013 = var2.n + method_7542(var3);
        method_7543(var3);
        method_7541(field_10018);
        var2 = field_10016.list[method_7542(field_10018)] as {
            // 822 obf: i.e
            e: number;
            // 822 obf: i.b
            b: number;
            // 822 obf: i.t
            t: unknown[];
            // 822 obf: i.n
            n: number;
        };
        var3 = var2.e;
        while (var3 > 16) {
            if (var3 == 99) {
                return -1;
            }
            method_7543(var2.b);
            var3 -= 16;
            method_7541(var3);
            var2 = var2.t[method_7542(var3)] as {
                // 822 obf: i.e
                e: number;
                // 822 obf: i.b
                b: number;
                // 822 obf: i.t
                t: unknown[];
                // 822 obf: i.n
                n: number;
            };
            var3 = var2.e;
        }
        method_7543(var2.b);
        method_7541(var3);
        field_10014 = field_10004 - var2.n - method_7542(var3);
        method_7543(var3);
        while (field_10013 > 0 && var1 < arg2) {
            field_10013--;
            field_10014 &= field_9995 - 1;
            field_10004 &= field_9995 - 1;
            arg0[arg1 + var1++] = field_10003![field_10004++] = field_10003![field_10014++];
        }
        if (var1 == arg2) {
            return arg2;
        }
    }
    field_10011 = -1;
    return var1;
};

// 822 obf: i.lv.z
const method_7545 = (arg0: number[], arg1: number, arg2: number): number => {
    let var1 = field_10010 & 7;
    method_7543(var1);
    method_7541(16);
    var1 = method_7542(16);
    method_7543(16);
    method_7541(16);
    if (var1 != (~field_10009 & 65535)) {
        return -1;
    }
    method_7543(16);
    field_10013 = var1;
    var1 = 0;
    while (field_10013 > 0 && var1 < arg2) {
        field_10013--;
        field_10004 &= field_9995 - 1;
        method_7541(8);
        arg0[arg1 + var1++] = field_10003![field_10004++] = method_7542(8);
        method_7543(8);
    }
    if (field_10013 == 0) {
        field_10011 = -1;
    }
    return var1;
};

// 822 obf: i.lv.K
const method_7546 = (arg0: number[], arg1: number, arg2: number): number => {
    if (field_10005 == null) {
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
        field_10007 = 7;
        let var3:
            | {
                  // 822 obf: i.status
                  status: number;
                  // 822 obf: i.root
                  root: unknown;
                  // 822 obf: i.m
                  m: number;
              }
            | undefined = method_7539(var2, 288, 257, field_10023, field_10024, field_10007);
        if (var3!.status != 0) {
            return -1;
        }
        field_10005 = var3!.root;
        field_10007 = var3!.m;
        for (var1 = 0; var1 < 30; var1++) {
            var2[var1] = 5;
        }
        field_10008 = 5;
        var3 = method_7539(var2, 30, 0, field_10025, field_10026, field_10008);
        if (var3!.status > 1) {
            field_10005 = null;
            return -1;
        }
        field_10006 = var3!.root;
        field_10008 = var3!.m;
    }
    field_10015 = field_10005 as {
        // 822 obf: i.list
        list: { b: number; n: number }[];
    } | null;
    field_10016 = field_10006 as {
        // 822 obf: i.list
        list: unknown[];
    };
    field_10017 = field_10007;
    field_10018 = field_10008;
    return method_7544(arg0, arg1, arg2);
};

// 822 obf: i.lv.D
const method_7547 = (arg0: number[], arg1: number, arg2: number): number => {
    let var1: number;
    let var2: number;
    let var3: number;

    const var4 = new Array<number>(316);

    for (var1 = 0; var1 < var4.length; var1++) {
        var4[var1] = 0;
    }
    method_7541(5);
    const var5 = 257 + method_7542(5);
    method_7543(5);
    method_7541(5);
    const var6 = 1 + method_7542(5);
    method_7543(5);
    method_7541(4);
    const var7 = 4 + method_7542(4);
    method_7543(4);
    if (var5 > 286 || var6 > 30) {
        return -1;
    }
    for (var2 = 0; var2 < var7; var2++) {
        method_7541(3);
        var4[field_10027[var2]] = method_7542(3);
        method_7543(3);
    }
    for (; var2 < 19; var2++) {
        var4[field_10027[var2]] = 0;
    }
    field_10017 = 7;
    let var8:
        | {
              // 822 obf: i.status
              status: number;
              // 822 obf: i.root
              root: unknown;
              // 822 obf: i.m
              m: number;
          }
        | undefined = method_7539(var4, 19, 19, null, null, field_10017);
    if (var8!.status != 0) {
        return -1;
    }
    field_10015 = var8!.root as {
        // 822 obf: i.list
        list: { b: number; n: number }[];
    } | null;
    field_10017 = var8!.m;
    const var9 = var5 + var6;
    var1 = var3 = 0;
    while (var1 < var9) {
        method_7541(field_10017);
        const var10: {
            // 822 obf: i.b
            b: number;
            // 822 obf: i.n
            n: number;
        } = field_10015!.list[method_7542(field_10017)];
        var2 = var10.b;
        method_7543(var2);
        var2 = var10.n;
        if (var2 < 16) {
            var4[var1++] = var3 = var2;
        } else if (var2 == 16) {
            method_7541(2);
            var2 = 3 + method_7542(2);
            method_7543(2);
            if (var1 + var2 > var9) {
                return -1;
            }
            while (var2-- > 0) {
                var4[var1++] = var3;
            }
        } else if (var2 == 17) {
            method_7541(3);
            var2 = 3 + method_7542(3);
            method_7543(3);
            if (var1 + var2 > var9) {
                return -1;
            }
            while (var2-- > 0) {
                var4[var1++] = 0;
            }
            var3 = 0;
        } else {
            method_7541(7);
            var2 = 11 + method_7542(7);
            method_7543(7);
            if (var1 + var2 > var9) {
                return -1;
            }
            while (var2-- > 0) {
                var4[var1++] = 0;
            }
            var3 = 0;
        }
    }
    field_10017 = field_9999;
    var8 = method_7539(var4, var5, 257, field_10023, field_10024, field_10017);
    if (field_10017 == 0) {
        var8!.status = 1;
    }
    if (var8!.status != 0) {
        if (var8!.status == 1) {
        }
        return -1;
    }
    field_10015 = var8!.root as {
        // 822 obf: i.list
        list: { b: number; n: number }[];
    } | null;
    field_10017 = var8!.m;
    for (var1 = 0; var1 < var6; var1++) {
        var4[var1] = var4[var1 + var5];
    }
    field_10018 = field_10000;
    var8 = method_7539(var4, var6, 0, field_10025, field_10026, field_10018);
    field_10016 = var8!.root as {
        // 822 obf: i.list
        list: unknown[];
    };
    field_10018 = var8!.m;
    if (field_10018 == 0 && var5 > 257) {
        return -1;
    }
    if (var8!.status == 1) {
    }
    if (var8!.status != 0) {
        return -1;
    }
    return method_7544(arg0, arg1, arg2);
};

// 822 obf: i.lv.P
method_7536 = (): void => {
    if (field_10003 === null) {
        field_10003 = new Uint8Array(new ArrayBuffer(2 * field_9995));
    }
    field_10004 = 0;
    field_10009 = 0;
    field_10010 = 0;
    field_10011 = -1;
    field_10012 = false;
    field_10013 = field_10014 = 0;
    field_10015 = null;
};

// 822 obf: i.lv.H
method_7537 = (arg0: number[], arg1: number, arg2: number): number => {
    let var2: number;
    let var1 = 0;
    while (var1 < arg2) {
        if (field_10012 && field_10011 == -1) {
            return var1;
        }
        if (field_10013 > 0) {
            if (field_10011 != field_9996) {
                while (field_10013 > 0 && var1 < arg2) {
                    field_10013--;
                    field_10014 &= field_9995 - 1;
                    field_10004 &= field_9995 - 1;
                    arg0[arg1 + var1++] = field_10003![field_10004++] = field_10003![field_10014++];
                }
            } else {
                while (field_10013 > 0 && var1 < arg2) {
                    field_10013--;
                    field_10004 &= field_9995 - 1;
                    method_7541(8);
                    arg0[arg1 + var1++] = field_10003![field_10004++] = method_7542(8);
                    method_7543(8);
                }
                if (field_10013 == 0) {
                    field_10011 = -1;
                }
            }
            if (var1 == arg2) {
                return var1;
            }
        }
        if (field_10011 == -1) {
            if (field_10012) {
                break;
            }
            method_7541(1);
            if (method_7542(1) != 0) {
                field_10012 = true;
            }
            method_7543(1);
            method_7541(2);
            field_10011 = method_7542(2);
            method_7543(2);
            field_10015 = null;
            field_10013 = 0;
        }
        const selector = field_10011;
        if (selector === 0) {
            var2 = method_7545(arg0, arg1 + var1, arg2 - var1);
        } else if (selector === 1) {
            if (field_10015 != null) {
                var2 = method_7544(arg0, arg1 + var1, arg2 - var1);
            } else {
                var2 = method_7546(arg0, arg1 + var1, arg2 - var1);
            }
        } else if (selector === 2) {
            if (field_10015 != null) {
                var2 = method_7544(arg0, arg1 + var1, arg2 - var1);
            } else {
                var2 = method_7547(arg0, arg1 + var1, arg2 - var1);
            }
        } else {
            var2 = -1;
        }
        if (var2 == -1) {
            if (field_10012) {
                return 0;
            }
            return -1;
        }
        var1 += var2;
    }
    return var1;
};
