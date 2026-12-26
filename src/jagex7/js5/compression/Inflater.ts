// 822 obf: bootstrap.lv.P
let method_4555: () => void;
// 822 obf: bootstrap.lv.H
let method_4556: (arg0: number[], arg1: number, arg2: number) => number;

// 822 obf: bootstrap.lv.q
const field_5217 = 32768;
// 822 obf: bootstrap.lv.A
const field_5218 = 0;
// 822 obf: bootstrap.lv.I
const field_5219 = 1;
// 822 obf: bootstrap.lv.j
const field_5220 = 2;
// 822 obf: bootstrap.lv.V
const field_5221 = 9;
// 822 obf: bootstrap.lv.i
const field_5222 = 6;
// 822 obf: bootstrap.lv.x
const field_5223 = 32768;
// 822 obf: bootstrap.lv.a
const field_5224 = 64;
// 822 obf: bootstrap.lv.F
let field_5225: Uint8Array | null = null;
// 822 obf: bootstrap.lv.m
let field_5226: number;
// 822 obf: bootstrap.lv.T
let field_5227: unknown = null;
// 822 obf: bootstrap.lv.b
let field_5228: unknown;
// 822 obf: bootstrap.lv.M
let field_5229: number;
let field_5230: number;
// 822 obf: bootstrap.lv.v
let field_5231: number;
// 822 obf: bootstrap.lv.u
let field_5232: number;
// 822 obf: bootstrap.lv.X
let field_5233: number;
// 822 obf: bootstrap.lv.O
let field_5234: boolean;
// 822 obf: bootstrap.lv.W
let field_5235: number;
// 822 obf: bootstrap.lv.B
let field_5236: number;
// 822 obf: bootstrap.lv.o
let field_5237: {
    // 822 obf: bootstrap.list
    list: { b: number; n: number }[];
} | null;
let field_5238: {
    // 822 obf: bootstrap.list
    list: unknown[];
};
// 822 obf: bootstrap.lv.g
let field_5239: number;
let field_5240: number;
// 822 obf: bootstrap.lv.E
let field_5241: Uint8Array | null;
// 822 obf: bootstrap.lv.G
let field_5242: number;
// 822 obf: bootstrap.lv.t
let field_5243: number;
// 822 obf: bootstrap.lv.R
const field_5244 = new Array<number>(0, 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047, 4095, 8191, 16383, 32767, 65535);
// 822 obf: bootstrap.lv.c
const field_5245 = new Array<number>(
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
// 822 obf: bootstrap.lv.L
const field_5246 = new Array<number>(0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 99, 99);
// 822 obf: bootstrap.lv.J
const field_5247 = new Array<number>(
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
// 822 obf: bootstrap.lv.C
const field_5248 = new Array<number>(0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13);
// 822 obf: bootstrap.lv.s
const field_5249 = new Array<number>(16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15);
// 822 obf: bootstrap.lv.N
// 822 obf: bootstrap.lv
export class Inflater {
    private constructor() {}

    // 822 obf: bootstrap.lv.S
    // 822 obf: bootstrap.lv._cyl
    static inflate(arg0: ArrayBuffer, arg1: ArrayBuffer, arg2: number): void {
        method_4555();
        field_5241 = new Uint8Array(arg1);
        field_5242 = arg2;
        if (field_5241[arg2] != 31 || field_5241[arg2 + 1] != 139) {
            throw new Error('804 ');
        }
        field_5242 += 10;
        field_5243 = arg1.byteLength - 4;
        const var1 = new Array<number>(1024);
        const var2 = new Uint8Array(arg0);
        let var3 = method_4556(var1, 0, var1.length);
        let var4 = 0;
        let var5 = 0;
        while (var3 > 0) {
            for (var4 = 0; var4 < var3; var4++) {
                var2[var5++] = var1[var4];
            }
            var3 = method_4556(var1, 0, var1.length);
        }
        field_5241 = null;
    }
}

// 822 obf: bootstrap.lv.n
const method_4558 = (arg0: number[], arg1: number, arg2: number, arg3: number[] | null, arg4: number[] | null, arg5: number) => {
    const var1 = {
        field_1312: 16,
        field_1313: 288,
        status: 0,
        root: null,
        m: 0
    };

    const var2 = new Array<number>(var1.field_1312 + 1);

    let var3: number;

    let var4: number;
    let var5: number;

    const var6 = new Array<number>(var1.field_1312 + 1);

    const var7 = {
        e: 0,
        b: 0,
        n: 0,
        t: null
    };
    const var8 = new Array<
        { e: number; b: number; n: number; t: { e: number; b: number; n: number; t: unknown[] | null }[] | null }[] | null
    >(var1.field_1312);
    const var9 = new Array<number>(var1.field_1313);

    const var10 = new Array<number>(var1.field_1312 + 1);

    let var11: number;

    let var12: {
        // 822 obf: bootstrap.next
        next: { next: null; list: null } | null;
        // 822 obf: bootstrap.list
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
    const var13 = arg1 > 256 ? arg0[256] : var1.field_1312;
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
    for (var5 = 1; var5 <= var1.field_1312; var5++) {
        if (var2[var5] != 0) {
            break;
        }
    }
    let var16 = var5;
    if (arg5 < var5) {
        arg5 = var5;
    }
    for (var4 = var1.field_1312; var4 != 0; var4--) {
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

// 822 obf: bootstrap.lv.e
const method_4559 = (): number => {
    if (field_5243 == field_5242) {
        return -1;
    }
    return field_5241![field_5242++] & 255;
};

// 822 obf: bootstrap.lv.U
const method_4560 = (arg0: number): void => {
    while (field_5232 < arg0) {
        field_5231 |= method_4559() << field_5232;
        field_5232 += 8;
    }
};

// 822 obf: bootstrap.lv.y
const method_4561 = (arg0: number): number => field_5231 & field_5244[arg0];

// 822 obf: bootstrap.lv.d
const method_4562 = (arg0: number): void => {
    field_5231 >>= arg0;
    field_5232 -= arg0;
};

// 822 obf: bootstrap.lv.h
const method_4563 = (arg0: number[], arg1: number, arg2: number): number => {
    if (arg2 == 0) {
        return 0;
    }
    let var1 = 0;
    for (;;) {
        method_4560(field_5239);
        let var2 = field_5237!.list[method_4561(field_5239)] as {
            // 822 obf: bootstrap.e
            e: number;
            // 822 obf: bootstrap.b
            b: number;
            // 822 obf: bootstrap.t
            t: unknown[];
            // 822 obf: bootstrap.n
            n: number;
        };
        let var3 = var2.e;
        while (var3 > 16) {
            if (var3 == 99) {
                return -1;
            }
            method_4562(var2.b);
            var3 -= 16;
            method_4560(var3);
            var2 = var2.t[method_4561(var3)] as {
                // 822 obf: bootstrap.e
                e: number;
                // 822 obf: bootstrap.b
                b: number;
                // 822 obf: bootstrap.t
                t: unknown[];
                // 822 obf: bootstrap.n
                n: number;
            };
            var3 = var2.e;
        }
        method_4562(var2.b);
        if (var3 == 16) {
            field_5226 &= field_5217 - 1;
            arg0[arg1 + var1++] = field_5225![field_5226++] = var2.n;
            if (var1 == arg2) {
                return arg2;
            }
            continue;
        }
        if (var3 == 15) {
            break;
        }
        method_4560(var3);
        field_5235 = var2.n + method_4561(var3);
        method_4562(var3);
        method_4560(field_5240);
        var2 = field_5238.list[method_4561(field_5240)] as {
            // 822 obf: bootstrap.e
            e: number;
            // 822 obf: bootstrap.b
            b: number;
            // 822 obf: bootstrap.t
            t: unknown[];
            // 822 obf: bootstrap.n
            n: number;
        };
        var3 = var2.e;
        while (var3 > 16) {
            if (var3 == 99) {
                return -1;
            }
            method_4562(var2.b);
            var3 -= 16;
            method_4560(var3);
            var2 = var2.t[method_4561(var3)] as {
                // 822 obf: bootstrap.e
                e: number;
                // 822 obf: bootstrap.b
                b: number;
                // 822 obf: bootstrap.t
                t: unknown[];
                // 822 obf: bootstrap.n
                n: number;
            };
            var3 = var2.e;
        }
        method_4562(var2.b);
        method_4560(var3);
        field_5236 = field_5226 - var2.n - method_4561(var3);
        method_4562(var3);
        while (field_5235 > 0 && var1 < arg2) {
            field_5235--;
            field_5236 &= field_5217 - 1;
            field_5226 &= field_5217 - 1;
            arg0[arg1 + var1++] = field_5225![field_5226++] = field_5225![field_5236++];
        }
        if (var1 == arg2) {
            return arg2;
        }
    }
    field_5233 = -1;
    return var1;
};

// 822 obf: bootstrap.lv.z
const method_4564 = (arg0: number[], arg1: number, arg2: number): number => {
    let var1 = field_5232 & 7;
    method_4562(var1);
    method_4560(16);
    var1 = method_4561(16);
    method_4562(16);
    method_4560(16);
    if (var1 != (~field_5231 & 65535)) {
        return -1;
    }
    method_4562(16);
    field_5235 = var1;
    var1 = 0;
    while (field_5235 > 0 && var1 < arg2) {
        field_5235--;
        field_5226 &= field_5217 - 1;
        method_4560(8);
        arg0[arg1 + var1++] = field_5225![field_5226++] = method_4561(8);
        method_4562(8);
    }
    if (field_5235 == 0) {
        field_5233 = -1;
    }
    return var1;
};

// 822 obf: bootstrap.lv.K
const method_4565 = (arg0: number[], arg1: number, arg2: number): number => {
    if (field_5227 == null) {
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
        field_5229 = 7;
        let var3:
            | {
                  // 822 obf: bootstrap.status
                  status: number;
                  // 822 obf: bootstrap.root
                  root: unknown;
                  // 822 obf: bootstrap.m
                  m: number;
              }
            | undefined = method_4558(var2, 288, 257, field_5245, field_5246, field_5229);
        if (var3!.status != 0) {
            return -1;
        }
        field_5227 = var3!.root;
        field_5229 = var3!.m;
        for (var1 = 0; var1 < 30; var1++) {
            var2[var1] = 5;
        }
        field_5230 = 5;
        var3 = method_4558(var2, 30, 0, field_5247, field_5248, field_5230);
        if (var3!.status > 1) {
            field_5227 = null;
            return -1;
        }
        field_5228 = var3!.root;
        field_5230 = var3!.m;
    }
    field_5237 = field_5227 as {
        // 822 obf: bootstrap.list
        list: { b: number; n: number }[];
    } | null;
    field_5238 = field_5228 as {
        // 822 obf: bootstrap.list
        list: unknown[];
    };
    field_5239 = field_5229;
    field_5240 = field_5230;
    return method_4563(arg0, arg1, arg2);
};

// 822 obf: bootstrap.lv.D
const method_4566 = (arg0: number[], arg1: number, arg2: number): number => {
    let var1: number;
    let var2: number;
    let var3: number;

    const var4 = new Array<number>(316);

    for (var1 = 0; var1 < var4.length; var1++) {
        var4[var1] = 0;
    }
    method_4560(5);
    const var5 = 257 + method_4561(5);
    method_4562(5);
    method_4560(5);
    const var6 = 1 + method_4561(5);
    method_4562(5);
    method_4560(4);
    const var7 = 4 + method_4561(4);
    method_4562(4);
    if (var5 > 286 || var6 > 30) {
        return -1;
    }
    for (var2 = 0; var2 < var7; var2++) {
        method_4560(3);
        var4[field_5249[var2]] = method_4561(3);
        method_4562(3);
    }
    for (; var2 < 19; var2++) {
        var4[field_5249[var2]] = 0;
    }
    field_5239 = 7;
    let var8:
        | {
              // 822 obf: bootstrap.status
              status: number;
              // 822 obf: bootstrap.root
              root: unknown;
              // 822 obf: bootstrap.m
              m: number;
          }
        | undefined = method_4558(var4, 19, 19, null, null, field_5239);
    if (var8!.status != 0) {
        return -1;
    }
    field_5237 = var8!.root as {
        // 822 obf: bootstrap.list
        list: { b: number; n: number }[];
    } | null;
    field_5239 = var8!.m;
    const var9 = var5 + var6;
    var1 = var3 = 0;
    while (var1 < var9) {
        method_4560(field_5239);
        const var10: {
            // 822 obf: bootstrap.b
            b: number;
            // 822 obf: bootstrap.n
            n: number;
        } = field_5237!.list[method_4561(field_5239)];
        var2 = var10.b;
        method_4562(var2);
        var2 = var10.n;
        if (var2 < 16) {
            var4[var1++] = var3 = var2;
        } else if (var2 == 16) {
            method_4560(2);
            var2 = 3 + method_4561(2);
            method_4562(2);
            if (var1 + var2 > var9) {
                return -1;
            }
            while (var2-- > 0) {
                var4[var1++] = var3;
            }
        } else if (var2 == 17) {
            method_4560(3);
            var2 = 3 + method_4561(3);
            method_4562(3);
            if (var1 + var2 > var9) {
                return -1;
            }
            while (var2-- > 0) {
                var4[var1++] = 0;
            }
            var3 = 0;
        } else {
            method_4560(7);
            var2 = 11 + method_4561(7);
            method_4562(7);
            if (var1 + var2 > var9) {
                return -1;
            }
            while (var2-- > 0) {
                var4[var1++] = 0;
            }
            var3 = 0;
        }
    }
    field_5239 = field_5221;
    var8 = method_4558(var4, var5, 257, field_5245, field_5246, field_5239);
    if (field_5239 == 0) {
        var8!.status = 1;
    }
    if (var8!.status != 0) {
        if (var8!.status == 1) {
        }
        return -1;
    }
    field_5237 = var8!.root as {
        // 822 obf: bootstrap.list
        list: { b: number; n: number }[];
    } | null;
    field_5239 = var8!.m;
    for (var1 = 0; var1 < var6; var1++) {
        var4[var1] = var4[var1 + var5];
    }
    field_5240 = field_5222;
    var8 = method_4558(var4, var6, 0, field_5247, field_5248, field_5240);
    field_5238 = var8!.root as {
        // 822 obf: bootstrap.list
        list: unknown[];
    };
    field_5240 = var8!.m;
    if (field_5240 == 0 && var5 > 257) {
        return -1;
    }
    if (var8!.status == 1) {
    }
    if (var8!.status != 0) {
        return -1;
    }
    return method_4563(arg0, arg1, arg2);
};

// 822 obf: bootstrap.lv.P
method_4555 = (): void => {
    if (field_5225 === null) {
        field_5225 = new Uint8Array(new ArrayBuffer(2 * field_5217));
    }
    field_5226 = 0;
    field_5231 = 0;
    field_5232 = 0;
    field_5233 = -1;
    field_5234 = false;
    field_5235 = field_5236 = 0;
    field_5237 = null;
};

// 822 obf: bootstrap.lv.H
method_4556 = (arg0: number[], arg1: number, arg2: number): number => {
    let var2: number;
    let var1 = 0;
    while (var1 < arg2) {
        if (field_5234 && field_5233 == -1) {
            return var1;
        }
        if (field_5235 > 0) {
            if (field_5233 != field_5218) {
                while (field_5235 > 0 && var1 < arg2) {
                    field_5235--;
                    field_5236 &= field_5217 - 1;
                    field_5226 &= field_5217 - 1;
                    arg0[arg1 + var1++] = field_5225![field_5226++] = field_5225![field_5236++];
                }
            } else {
                while (field_5235 > 0 && var1 < arg2) {
                    field_5235--;
                    field_5226 &= field_5217 - 1;
                    method_4560(8);
                    arg0[arg1 + var1++] = field_5225![field_5226++] = method_4561(8);
                    method_4562(8);
                }
                if (field_5235 == 0) {
                    field_5233 = -1;
                }
            }
            if (var1 == arg2) {
                return var1;
            }
        }
        if (field_5233 == -1) {
            if (field_5234) {
                break;
            }
            method_4560(1);
            if (method_4561(1) != 0) {
                field_5234 = true;
            }
            method_4562(1);
            method_4560(2);
            field_5233 = method_4561(2);
            method_4562(2);
            field_5237 = null;
            field_5235 = 0;
        }
        const selector = field_5233;
        if (selector === 0) {
            var2 = method_4564(arg0, arg1 + var1, arg2 - var1);
        } else if (selector === 1) {
            if (field_5237 != null) {
                var2 = method_4563(arg0, arg1 + var1, arg2 - var1);
            } else {
                var2 = method_4565(arg0, arg1 + var1, arg2 - var1);
            }
        } else if (selector === 2) {
            if (field_5237 != null) {
                var2 = method_4563(arg0, arg1 + var1, arg2 - var1);
            } else {
                var2 = method_4566(arg0, arg1 + var1, arg2 - var1);
            }
        } else {
            var2 = -1;
        }
        if (var2 == -1) {
            if (field_5234) {
                return 0;
            }
            return -1;
        }
        var1 += var2;
    }
    return var1;
};
