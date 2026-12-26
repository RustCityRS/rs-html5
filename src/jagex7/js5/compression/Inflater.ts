// 858 obf: bootstrap.bid.Q
let method_3275: () => void;
// 858 obf: bootstrap.bid.H
let method_3276: (arg0: number[], arg1: number, arg2: number) => number;

// 858 obf: bootstrap.bid.q
const field_3302 = 32768;
// 858 obf: bootstrap.bid.A
const field_3303 = 0;
// 858 obf: bootstrap.bid.I
const field_3304 = 1;
// 858 obf: bootstrap.bid.j
const field_3305 = 2;
// 858 obf: bootstrap.bid.V
const field_3306 = 9;
// 858 obf: bootstrap.bid.i
const field_3307 = 6;
// 858 obf: bootstrap.bid.x
const field_3308 = 32768;
// 858 obf: bootstrap.bid.a
const field_3309 = 64;
// 858 obf: bootstrap.bid.F
let field_3310: Uint8Array | null = null;
// 858 obf: bootstrap.bid.m
let field_3311: number;
// 858 obf: bootstrap.bid.T
let field_3312: unknown = null;
// 858 obf: bootstrap.bid.b
let field_3313: unknown;
// 858 obf: bootstrap.bid.N
let field_3314: number;
let field_3315: number;
// 858 obf: bootstrap.bid.v
let field_3316: number;
// 858 obf: bootstrap.bid.u
let field_3317: number;
// 858 obf: bootstrap.bid.X
let field_3318: number;
// 858 obf: bootstrap.bid.P
let field_3319: boolean;
// 858 obf: bootstrap.bid.W
let field_3320: number;
// 858 obf: bootstrap.bid.B
let field_3321: number;
// 858 obf: bootstrap.bid.o
let field_3322: {
    // 858 obf: bootstrap.list
    list: { b: number; n: number }[];
} | null;
let field_3323: {
    // 858 obf: bootstrap.list
    list: unknown[];
};
// 858 obf: bootstrap.bid.g
let field_3324: number;
let field_3325: number;
// 858 obf: bootstrap.bid.E
let field_3326: Uint8Array | null;
// 858 obf: bootstrap.bid.G
let field_3327: number;
// 858 obf: bootstrap.bid.t
let field_3328: number;
// 858 obf: bootstrap.bid.S
const field_3329 = new Array<number>(0, 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047, 4095, 8191, 16383, 32767, 65535);
// 858 obf: bootstrap.bid.c
const field_3330 = new Array<number>(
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
// 858 obf: bootstrap.bid.M
const field_3331 = new Array<number>(0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 99, 99);
// 858 obf: bootstrap.bid.J
const field_3332 = new Array<number>(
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
// 858 obf: bootstrap.bid.C
const field_3333 = new Array<number>(0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13);
// 858 obf: bootstrap.bid.s
const field_3334 = new Array<number>(16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15);
// 858 obf: bootstrap.bid.O
// 858 obf: bootstrap.bid
export class Inflater {
    private constructor() {}

    // 858 obf: bootstrap.bid.L
    // 858 obf: bootstrap.bid._czc
    static inflate(arg0: ArrayBuffer, arg1: ArrayBuffer, arg2: number): void {
        method_3275();
        field_3326 = new Uint8Array(arg1);
        field_3327 = arg2;
        if (field_3326[arg2] != 31 || field_3326[arg2 + 1] != 139) {
            throw new Error('926 ');
        }
        field_3327 += 10;
        field_3328 = arg1.byteLength - 4;
        const var1 = new Array<number>(1024);
        const var2 = new Uint8Array(arg0);
        let var3 = method_3276(var1, 0, var1.length);
        let var4 = 0;
        let var5 = 0;
        while (var3 > 0) {
            for (var4 = 0; var4 < var3; var4++) {
                var2[var5++] = var1[var4];
            }
            var3 = method_3276(var1, 0, var1.length);
        }
        field_3326 = null;
    }
}

// 858 obf: bootstrap.bid.n
const method_3278 = (arg0: number[], arg1: number, arg2: number, arg3: number[] | null, arg4: number[] | null, arg5: number) => {
    const var1 = {
        field_972: 16,
        field_973: 288,
        status: 0,
        root: null,
        m: 0
    };

    const var2 = new Array<number>(var1.field_972 + 1);

    let var3: number;

    let var4: number;
    let var5: number;

    const var6 = new Array<number>(var1.field_972 + 1);

    const var7 = {
        e: 0,
        b: 0,
        n: 0,
        t: null
    };
    const var8 = new Array<
        { e: number; b: number; n: number; t: { e: number; b: number; n: number; t: unknown[] | null }[] | null }[] | null
    >(var1.field_972);
    const var9 = new Array<number>(var1.field_973);

    const var10 = new Array<number>(var1.field_972 + 1);

    let var11: number;

    let var12: {
        // 858 obf: bootstrap.next
        next: { next: null; list: null } | null;
        // 858 obf: bootstrap.list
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
    const var13 = arg1 > 256 ? arg0[256] : var1.field_972;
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
    for (var5 = 1; var5 <= var1.field_972; var5++) {
        if (var2[var5] != 0) {
            break;
        }
    }
    let var16 = var5;
    if (arg5 < var5) {
        arg5 = var5;
    }
    for (var4 = var1.field_972; var4 != 0; var4--) {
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

// 858 obf: bootstrap.bid.e
const method_3279 = (): number => {
    if (field_3328 == field_3327) {
        return -1;
    }
    return field_3326![field_3327++] & 255;
};

// 858 obf: bootstrap.bid.U
const method_3280 = (arg0: number): void => {
    while (field_3317 < arg0) {
        field_3316 |= method_3279() << field_3317;
        field_3317 += 8;
    }
};

// 858 obf: bootstrap.bid.y
const method_3281 = (arg0: number): number => field_3316 & field_3329[arg0];

// 858 obf: bootstrap.bid.d
const method_3282 = (arg0: number): void => {
    field_3316 >>= arg0;
    field_3317 -= arg0;
};

// 858 obf: bootstrap.bid.h
const method_3283 = (arg0: number[], arg1: number, arg2: number): number => {
    if (arg2 == 0) {
        return 0;
    }
    let var1 = 0;
    for (;;) {
        method_3280(field_3324);
        let var2 = field_3322!.list[method_3281(field_3324)] as {
            // 858 obf: bootstrap.e
            e: number;
            // 858 obf: bootstrap.b
            b: number;
            // 858 obf: bootstrap.t
            t: unknown[];
            // 858 obf: bootstrap.n
            n: number;
        };
        let var3 = var2.e;
        while (var3 > 16) {
            if (var3 == 99) {
                return -1;
            }
            method_3282(var2.b);
            var3 -= 16;
            method_3280(var3);
            var2 = var2.t[method_3281(var3)] as {
                // 858 obf: bootstrap.e
                e: number;
                // 858 obf: bootstrap.b
                b: number;
                // 858 obf: bootstrap.t
                t: unknown[];
                // 858 obf: bootstrap.n
                n: number;
            };
            var3 = var2.e;
        }
        method_3282(var2.b);
        if (var3 == 16) {
            field_3311 &= field_3302 - 1;
            arg0[arg1 + var1++] = field_3310![field_3311++] = var2.n;
            if (var1 == arg2) {
                return arg2;
            }
            continue;
        }
        if (var3 == 15) {
            break;
        }
        method_3280(var3);
        field_3320 = var2.n + method_3281(var3);
        method_3282(var3);
        method_3280(field_3325);
        var2 = field_3323.list[method_3281(field_3325)] as {
            // 858 obf: bootstrap.e
            e: number;
            // 858 obf: bootstrap.b
            b: number;
            // 858 obf: bootstrap.t
            t: unknown[];
            // 858 obf: bootstrap.n
            n: number;
        };
        var3 = var2.e;
        while (var3 > 16) {
            if (var3 == 99) {
                return -1;
            }
            method_3282(var2.b);
            var3 -= 16;
            method_3280(var3);
            var2 = var2.t[method_3281(var3)] as {
                // 858 obf: bootstrap.e
                e: number;
                // 858 obf: bootstrap.b
                b: number;
                // 858 obf: bootstrap.t
                t: unknown[];
                // 858 obf: bootstrap.n
                n: number;
            };
            var3 = var2.e;
        }
        method_3282(var2.b);
        method_3280(var3);
        field_3321 = field_3311 - var2.n - method_3281(var3);
        method_3282(var3);
        while (field_3320 > 0 && var1 < arg2) {
            field_3320--;
            field_3321 &= field_3302 - 1;
            field_3311 &= field_3302 - 1;
            arg0[arg1 + var1++] = field_3310![field_3311++] = field_3310![field_3321++];
        }
        if (var1 == arg2) {
            return arg2;
        }
    }
    field_3318 = -1;
    return var1;
};

// 858 obf: bootstrap.bid.z
const method_3284 = (arg0: number[], arg1: number, arg2: number): number => {
    let var1 = field_3317 & 7;
    method_3282(var1);
    method_3280(16);
    var1 = method_3281(16);
    method_3282(16);
    method_3280(16);
    if (var1 != (~field_3316 & 65535)) {
        return -1;
    }
    method_3282(16);
    field_3320 = var1;
    var1 = 0;
    while (field_3320 > 0 && var1 < arg2) {
        field_3320--;
        field_3311 &= field_3302 - 1;
        method_3280(8);
        arg0[arg1 + var1++] = field_3310![field_3311++] = method_3281(8);
        method_3282(8);
    }
    if (field_3320 == 0) {
        field_3318 = -1;
    }
    return var1;
};

// 858 obf: bootstrap.bid.K
const method_3285 = (arg0: number[], arg1: number, arg2: number): number => {
    if (field_3312 == null) {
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
        field_3314 = 7;
        let var3:
            | {
                  // 858 obf: bootstrap.status
                  status: number;
                  // 858 obf: bootstrap.root
                  root: unknown;
                  // 858 obf: bootstrap.m
                  m: number;
              }
            | undefined = method_3278(var2, 288, 257, field_3330, field_3331, field_3314);
        if (var3!.status != 0) {
            return -1;
        }
        field_3312 = var3!.root;
        field_3314 = var3!.m;
        for (var1 = 0; var1 < 30; var1++) {
            var2[var1] = 5;
        }
        field_3315 = 5;
        var3 = method_3278(var2, 30, 0, field_3332, field_3333, field_3315);
        if (var3!.status > 1) {
            field_3312 = null;
            return -1;
        }
        field_3313 = var3!.root;
        field_3315 = var3!.m;
    }
    field_3322 = field_3312 as {
        // 858 obf: bootstrap.list
        list: { b: number; n: number }[];
    } | null;
    field_3323 = field_3313 as {
        // 858 obf: bootstrap.list
        list: unknown[];
    };
    field_3324 = field_3314;
    field_3325 = field_3315;
    return method_3283(arg0, arg1, arg2);
};

// 858 obf: bootstrap.bid.D
const method_3286 = (arg0: number[], arg1: number, arg2: number): number => {
    let var1: number;
    let var2: number;
    let var3: number;

    const var4 = new Array<number>(316);

    for (var1 = 0; var1 < var4.length; var1++) {
        var4[var1] = 0;
    }
    method_3280(5);
    const var5 = 257 + method_3281(5);
    method_3282(5);
    method_3280(5);
    const var6 = 1 + method_3281(5);
    method_3282(5);
    method_3280(4);
    const var7 = 4 + method_3281(4);
    method_3282(4);
    if (var5 > 286 || var6 > 30) {
        return -1;
    }
    for (var2 = 0; var2 < var7; var2++) {
        method_3280(3);
        var4[field_3334[var2]] = method_3281(3);
        method_3282(3);
    }
    for (; var2 < 19; var2++) {
        var4[field_3334[var2]] = 0;
    }
    field_3324 = 7;
    let var8:
        | {
              // 858 obf: bootstrap.status
              status: number;
              // 858 obf: bootstrap.root
              root: unknown;
              // 858 obf: bootstrap.m
              m: number;
          }
        | undefined = method_3278(var4, 19, 19, null, null, field_3324);
    if (var8!.status != 0) {
        return -1;
    }
    field_3322 = var8!.root as {
        // 858 obf: bootstrap.list
        list: { b: number; n: number }[];
    } | null;
    field_3324 = var8!.m;
    const var9 = var5 + var6;
    var1 = var3 = 0;
    while (var1 < var9) {
        method_3280(field_3324);
        const var10: {
            // 858 obf: bootstrap.b
            b: number;
            // 858 obf: bootstrap.n
            n: number;
        } = field_3322!.list[method_3281(field_3324)];
        var2 = var10.b;
        method_3282(var2);
        var2 = var10.n;
        if (var2 < 16) {
            var4[var1++] = var3 = var2;
        } else if (var2 == 16) {
            method_3280(2);
            var2 = 3 + method_3281(2);
            method_3282(2);
            if (var1 + var2 > var9) {
                return -1;
            }
            while (var2-- > 0) {
                var4[var1++] = var3;
            }
        } else if (var2 == 17) {
            method_3280(3);
            var2 = 3 + method_3281(3);
            method_3282(3);
            if (var1 + var2 > var9) {
                return -1;
            }
            while (var2-- > 0) {
                var4[var1++] = 0;
            }
            var3 = 0;
        } else {
            method_3280(7);
            var2 = 11 + method_3281(7);
            method_3282(7);
            if (var1 + var2 > var9) {
                return -1;
            }
            while (var2-- > 0) {
                var4[var1++] = 0;
            }
            var3 = 0;
        }
    }
    field_3324 = field_3306;
    var8 = method_3278(var4, var5, 257, field_3330, field_3331, field_3324);
    if (field_3324 == 0) {
        var8!.status = 1;
    }
    if (var8!.status != 0) {
        if (var8!.status == 1) {
        }
        return -1;
    }
    field_3322 = var8!.root as {
        // 858 obf: bootstrap.list
        list: { b: number; n: number }[];
    } | null;
    field_3324 = var8!.m;
    for (var1 = 0; var1 < var6; var1++) {
        var4[var1] = var4[var1 + var5];
    }
    field_3325 = field_3307;
    var8 = method_3278(var4, var6, 0, field_3332, field_3333, field_3325);
    field_3323 = var8!.root as {
        // 858 obf: bootstrap.list
        list: unknown[];
    };
    field_3325 = var8!.m;
    if (field_3325 == 0 && var5 > 257) {
        return -1;
    }
    if (var8!.status == 1) {
    }
    if (var8!.status != 0) {
        return -1;
    }
    return method_3283(arg0, arg1, arg2);
};

// 858 obf: bootstrap.bid.Q
method_3275 = (): void => {
    if (field_3310 === null) {
        field_3310 = new Uint8Array(new ArrayBuffer(2 * field_3302));
    }
    field_3311 = 0;
    field_3316 = 0;
    field_3317 = 0;
    field_3318 = -1;
    field_3319 = false;
    field_3320 = field_3321 = 0;
    field_3322 = null;
};

// 858 obf: bootstrap.bid.H
method_3276 = (arg0: number[], arg1: number, arg2: number): number => {
    let var2: number;
    let var1 = 0;
    while (var1 < arg2) {
        if (field_3319 && field_3318 == -1) {
            return var1;
        }
        if (field_3320 > 0) {
            if (field_3318 != field_3303) {
                while (field_3320 > 0 && var1 < arg2) {
                    field_3320--;
                    field_3321 &= field_3302 - 1;
                    field_3311 &= field_3302 - 1;
                    arg0[arg1 + var1++] = field_3310![field_3311++] = field_3310![field_3321++];
                }
            } else {
                while (field_3320 > 0 && var1 < arg2) {
                    field_3320--;
                    field_3311 &= field_3302 - 1;
                    method_3280(8);
                    arg0[arg1 + var1++] = field_3310![field_3311++] = method_3281(8);
                    method_3282(8);
                }
                if (field_3320 == 0) {
                    field_3318 = -1;
                }
            }
            if (var1 == arg2) {
                return var1;
            }
        }
        if (field_3318 == -1) {
            if (field_3319) {
                break;
            }
            method_3280(1);
            if (method_3281(1) != 0) {
                field_3319 = true;
            }
            method_3282(1);
            method_3280(2);
            field_3318 = method_3281(2);
            method_3282(2);
            field_3322 = null;
            field_3320 = 0;
        }
        const selector = field_3318;
        if (selector === 0) {
            var2 = method_3284(arg0, arg1 + var1, arg2 - var1);
        } else if (selector === 1) {
            if (field_3322 != null) {
                var2 = method_3283(arg0, arg1 + var1, arg2 - var1);
            } else {
                var2 = method_3285(arg0, arg1 + var1, arg2 - var1);
            }
        } else if (selector === 2) {
            if (field_3322 != null) {
                var2 = method_3283(arg0, arg1 + var1, arg2 - var1);
            } else {
                var2 = method_3286(arg0, arg1 + var1, arg2 - var1);
            }
        } else {
            var2 = -1;
        }
        if (var2 == -1) {
            if (field_3319) {
                return 0;
            }
            return -1;
        }
        var1 += var2;
    }
    return var1;
};
