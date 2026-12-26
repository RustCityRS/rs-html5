// 854 obf: bootstrap.blt.Q
let method_4170: () => void;
// 854 obf: bootstrap.blt.H
let method_4171: (arg0: number[], arg1: number, arg2: number) => number;

// 854 obf: bootstrap.blt.q
const field_4357 = 32768;
// 854 obf: bootstrap.blt.A
const field_4358 = 0;
// 854 obf: bootstrap.blt.I
const field_4359 = 1;
// 854 obf: bootstrap.blt.j
const field_4360 = 2;
// 854 obf: bootstrap.blt.V
const field_4361 = 9;
// 854 obf: bootstrap.blt.i
const field_4362 = 6;
// 854 obf: bootstrap.blt.x
const field_4363 = 32768;
// 854 obf: bootstrap.blt.a
const field_4364 = 64;
// 854 obf: bootstrap.blt.F
let field_4365: Uint8Array | null = null;
// 854 obf: bootstrap.blt.m
let field_4366: number;
// 854 obf: bootstrap.blt.T
let field_4367: unknown = null;
// 854 obf: bootstrap.blt.b
let field_4368: unknown;
// 854 obf: bootstrap.blt.M
let field_4369: number;
let field_4370: number;
// 854 obf: bootstrap.blt.v
let field_4371: number;
// 854 obf: bootstrap.blt.u
let field_4372: number;
// 854 obf: bootstrap.blt.X
let field_4373: number;
// 854 obf: bootstrap.blt.O
let field_4374: boolean;
// 854 obf: bootstrap.blt.W
let field_4375: number;
// 854 obf: bootstrap.blt.B
let field_4376: number;
// 854 obf: bootstrap.blt.o
let field_4377: {
    // 854 obf: bootstrap.list
    list: { b: number; n: number }[];
} | null;
let field_4378: {
    // 854 obf: bootstrap.list
    list: unknown[];
};
// 854 obf: bootstrap.blt.g
let field_4379: number;
let field_4380: number;
// 854 obf: bootstrap.blt.E
let field_4381: Uint8Array | null;
// 854 obf: bootstrap.blt.G
let field_4382: number;
// 854 obf: bootstrap.blt.t
let field_4383: number;
// 854 obf: bootstrap.blt.S
const field_4384 = new Array<number>(0, 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047, 4095, 8191, 16383, 32767, 65535);
// 854 obf: bootstrap.blt.c
const field_4385 = new Array<number>(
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
// 854 obf: bootstrap.blt.L
const field_4386 = new Array<number>(0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 99, 99);
// 854 obf: bootstrap.blt.J
const field_4387 = new Array<number>(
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
// 854 obf: bootstrap.blt.C
const field_4388 = new Array<number>(0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13);
// 854 obf: bootstrap.blt.s
const field_4389 = new Array<number>(16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15);
// 854 obf: bootstrap.blt.N
// 854 obf: bootstrap.blt
export class Inflater {
    private constructor() {}

    // 854 obf: bootstrap.blt.P
    // 854 obf: bootstrap.blt._cys
    static inflate(arg0: ArrayBuffer, arg1: ArrayBuffer, arg2: number): void {
        method_4170();
        field_4381 = new Uint8Array(arg1);
        field_4382 = arg2;
        if (field_4381[arg2] != 31 || field_4381[arg2 + 1] != 139) {
            throw new Error('1062 ');
        }
        field_4382 += 10;
        field_4383 = arg1.byteLength - 4;
        const var1 = new Array<number>(1024);
        const var2 = new Uint8Array(arg0);
        let var3 = method_4171(var1, 0, var1.length);
        let var4 = 0;
        let var5 = 0;
        while (var3 > 0) {
            for (var4 = 0; var4 < var3; var4++) {
                var2[var5++] = var1[var4];
            }
            var3 = method_4171(var1, 0, var1.length);
        }
        field_4381 = null;
    }
}

// 854 obf: bootstrap.blt.n
const method_4173 = (arg0: number[], arg1: number, arg2: number, arg3: number[] | null, arg4: number[] | null, arg5: number) => {
    const var1 = {
        field_299: 16,
        field_300: 288,
        status: 0,
        root: null,
        m: 0
    };

    const var2 = new Array<number>(var1.field_299 + 1);

    let var3: number;

    let var4: number;
    let var5: number;

    const var6 = new Array<number>(var1.field_299 + 1);

    const var7 = {
        e: 0,
        b: 0,
        n: 0,
        t: null
    };
    const var8 = new Array<
        { e: number; b: number; n: number; t: { e: number; b: number; n: number; t: unknown[] | null }[] | null }[] | null
    >(var1.field_299);
    const var9 = new Array<number>(var1.field_300);

    const var10 = new Array<number>(var1.field_299 + 1);

    let var11: number;

    let var12: {
        // 854 obf: bootstrap.next
        next: { next: null; list: null } | null;
        // 854 obf: bootstrap.list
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
    const var13 = arg1 > 256 ? arg0[256] : var1.field_299;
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
    for (var5 = 1; var5 <= var1.field_299; var5++) {
        if (var2[var5] != 0) {
            break;
        }
    }
    let var16 = var5;
    if (arg5 < var5) {
        arg5 = var5;
    }
    for (var4 = var1.field_299; var4 != 0; var4--) {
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

// 854 obf: bootstrap.blt.e
const method_4174 = (): number => {
    if (field_4383 == field_4382) {
        return -1;
    }
    return field_4381![field_4382++] & 255;
};

// 854 obf: bootstrap.blt.U
const method_4175 = (arg0: number): void => {
    while (field_4372 < arg0) {
        field_4371 |= method_4174() << field_4372;
        field_4372 += 8;
    }
};

// 854 obf: bootstrap.blt.y
const method_4176 = (arg0: number): number => field_4371 & field_4384[arg0];

// 854 obf: bootstrap.blt.d
const method_4177 = (arg0: number): void => {
    field_4371 >>= arg0;
    field_4372 -= arg0;
};

// 854 obf: bootstrap.blt.h
const method_4178 = (arg0: number[], arg1: number, arg2: number): number => {
    if (arg2 == 0) {
        return 0;
    }
    let var1 = 0;
    for (;;) {
        method_4175(field_4379);
        let var2 = field_4377!.list[method_4176(field_4379)] as {
            // 854 obf: bootstrap.e
            e: number;
            // 854 obf: bootstrap.b
            b: number;
            // 854 obf: bootstrap.t
            t: unknown[];
            // 854 obf: bootstrap.n
            n: number;
        };
        let var3 = var2.e;
        while (var3 > 16) {
            if (var3 == 99) {
                return -1;
            }
            method_4177(var2.b);
            var3 -= 16;
            method_4175(var3);
            var2 = var2.t[method_4176(var3)] as {
                // 854 obf: bootstrap.e
                e: number;
                // 854 obf: bootstrap.b
                b: number;
                // 854 obf: bootstrap.t
                t: unknown[];
                // 854 obf: bootstrap.n
                n: number;
            };
            var3 = var2.e;
        }
        method_4177(var2.b);
        if (var3 == 16) {
            field_4366 &= field_4357 - 1;
            arg0[arg1 + var1++] = field_4365![field_4366++] = var2.n;
            if (var1 == arg2) {
                return arg2;
            }
            continue;
        }
        if (var3 == 15) {
            break;
        }
        method_4175(var3);
        field_4375 = var2.n + method_4176(var3);
        method_4177(var3);
        method_4175(field_4380);
        var2 = field_4378.list[method_4176(field_4380)] as {
            // 854 obf: bootstrap.e
            e: number;
            // 854 obf: bootstrap.b
            b: number;
            // 854 obf: bootstrap.t
            t: unknown[];
            // 854 obf: bootstrap.n
            n: number;
        };
        var3 = var2.e;
        while (var3 > 16) {
            if (var3 == 99) {
                return -1;
            }
            method_4177(var2.b);
            var3 -= 16;
            method_4175(var3);
            var2 = var2.t[method_4176(var3)] as {
                // 854 obf: bootstrap.e
                e: number;
                // 854 obf: bootstrap.b
                b: number;
                // 854 obf: bootstrap.t
                t: unknown[];
                // 854 obf: bootstrap.n
                n: number;
            };
            var3 = var2.e;
        }
        method_4177(var2.b);
        method_4175(var3);
        field_4376 = field_4366 - var2.n - method_4176(var3);
        method_4177(var3);
        while (field_4375 > 0 && var1 < arg2) {
            field_4375--;
            field_4376 &= field_4357 - 1;
            field_4366 &= field_4357 - 1;
            arg0[arg1 + var1++] = field_4365![field_4366++] = field_4365![field_4376++];
        }
        if (var1 == arg2) {
            return arg2;
        }
    }
    field_4373 = -1;
    return var1;
};

// 854 obf: bootstrap.blt.z
const method_4179 = (arg0: number[], arg1: number, arg2: number): number => {
    let var1 = field_4372 & 7;
    method_4177(var1);
    method_4175(16);
    var1 = method_4176(16);
    method_4177(16);
    method_4175(16);
    if (var1 != (~field_4371 & 65535)) {
        return -1;
    }
    method_4177(16);
    field_4375 = var1;
    var1 = 0;
    while (field_4375 > 0 && var1 < arg2) {
        field_4375--;
        field_4366 &= field_4357 - 1;
        method_4175(8);
        arg0[arg1 + var1++] = field_4365![field_4366++] = method_4176(8);
        method_4177(8);
    }
    if (field_4375 == 0) {
        field_4373 = -1;
    }
    return var1;
};

// 854 obf: bootstrap.blt.K
const method_4180 = (arg0: number[], arg1: number, arg2: number): number => {
    if (field_4367 == null) {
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
        field_4369 = 7;
        let var3:
            | {
                  // 854 obf: bootstrap.status
                  status: number;
                  // 854 obf: bootstrap.root
                  root: unknown;
                  // 854 obf: bootstrap.m
                  m: number;
              }
            | undefined = method_4173(var2, 288, 257, field_4385, field_4386, field_4369);
        if (var3!.status != 0) {
            return -1;
        }
        field_4367 = var3!.root;
        field_4369 = var3!.m;
        for (var1 = 0; var1 < 30; var1++) {
            var2[var1] = 5;
        }
        field_4370 = 5;
        var3 = method_4173(var2, 30, 0, field_4387, field_4388, field_4370);
        if (var3!.status > 1) {
            field_4367 = null;
            return -1;
        }
        field_4368 = var3!.root;
        field_4370 = var3!.m;
    }
    field_4377 = field_4367 as {
        // 854 obf: bootstrap.list
        list: { b: number; n: number }[];
    } | null;
    field_4378 = field_4368 as {
        // 854 obf: bootstrap.list
        list: unknown[];
    };
    field_4379 = field_4369;
    field_4380 = field_4370;
    return method_4178(arg0, arg1, arg2);
};

// 854 obf: bootstrap.blt.D
const method_4181 = (arg0: number[], arg1: number, arg2: number): number => {
    let var1: number;
    let var2: number;
    let var3: number;

    const var4 = new Array<number>(316);

    for (var1 = 0; var1 < var4.length; var1++) {
        var4[var1] = 0;
    }
    method_4175(5);
    const var5 = 257 + method_4176(5);
    method_4177(5);
    method_4175(5);
    const var6 = 1 + method_4176(5);
    method_4177(5);
    method_4175(4);
    const var7 = 4 + method_4176(4);
    method_4177(4);
    if (var5 > 286 || var6 > 30) {
        return -1;
    }
    for (var2 = 0; var2 < var7; var2++) {
        method_4175(3);
        var4[field_4389[var2]] = method_4176(3);
        method_4177(3);
    }
    for (; var2 < 19; var2++) {
        var4[field_4389[var2]] = 0;
    }
    field_4379 = 7;
    let var8:
        | {
              // 854 obf: bootstrap.status
              status: number;
              // 854 obf: bootstrap.root
              root: unknown;
              // 854 obf: bootstrap.m
              m: number;
          }
        | undefined = method_4173(var4, 19, 19, null, null, field_4379);
    if (var8!.status != 0) {
        return -1;
    }
    field_4377 = var8!.root as {
        // 854 obf: bootstrap.list
        list: { b: number; n: number }[];
    } | null;
    field_4379 = var8!.m;
    const var9 = var5 + var6;
    var1 = var3 = 0;
    while (var1 < var9) {
        method_4175(field_4379);
        const var10: {
            // 854 obf: bootstrap.b
            b: number;
            // 854 obf: bootstrap.n
            n: number;
        } = field_4377!.list[method_4176(field_4379)];
        var2 = var10.b;
        method_4177(var2);
        var2 = var10.n;
        if (var2 < 16) {
            var4[var1++] = var3 = var2;
        } else if (var2 == 16) {
            method_4175(2);
            var2 = 3 + method_4176(2);
            method_4177(2);
            if (var1 + var2 > var9) {
                return -1;
            }
            while (var2-- > 0) {
                var4[var1++] = var3;
            }
        } else if (var2 == 17) {
            method_4175(3);
            var2 = 3 + method_4176(3);
            method_4177(3);
            if (var1 + var2 > var9) {
                return -1;
            }
            while (var2-- > 0) {
                var4[var1++] = 0;
            }
            var3 = 0;
        } else {
            method_4175(7);
            var2 = 11 + method_4176(7);
            method_4177(7);
            if (var1 + var2 > var9) {
                return -1;
            }
            while (var2-- > 0) {
                var4[var1++] = 0;
            }
            var3 = 0;
        }
    }
    field_4379 = field_4361;
    var8 = method_4173(var4, var5, 257, field_4385, field_4386, field_4379);
    if (field_4379 == 0) {
        var8!.status = 1;
    }
    if (var8!.status != 0) {
        if (var8!.status == 1) {
        }
        return -1;
    }
    field_4377 = var8!.root as {
        // 854 obf: bootstrap.list
        list: { b: number; n: number }[];
    } | null;
    field_4379 = var8!.m;
    for (var1 = 0; var1 < var6; var1++) {
        var4[var1] = var4[var1 + var5];
    }
    field_4380 = field_4362;
    var8 = method_4173(var4, var6, 0, field_4387, field_4388, field_4380);
    field_4378 = var8!.root as {
        // 854 obf: bootstrap.list
        list: unknown[];
    };
    field_4380 = var8!.m;
    if (field_4380 == 0 && var5 > 257) {
        return -1;
    }
    if (var8!.status == 1) {
    }
    if (var8!.status != 0) {
        return -1;
    }
    return method_4178(arg0, arg1, arg2);
};

// 854 obf: bootstrap.blt.Q
method_4170 = (): void => {
    if (field_4365 === null) {
        field_4365 = new Uint8Array(new ArrayBuffer(2 * field_4357));
    }
    field_4366 = 0;
    field_4371 = 0;
    field_4372 = 0;
    field_4373 = -1;
    field_4374 = false;
    field_4375 = field_4376 = 0;
    field_4377 = null;
};

// 854 obf: bootstrap.blt.H
method_4171 = (arg0: number[], arg1: number, arg2: number): number => {
    let var2: number;
    let var1 = 0;
    while (var1 < arg2) {
        if (field_4374 && field_4373 == -1) {
            return var1;
        }
        if (field_4375 > 0) {
            if (field_4373 != field_4358) {
                while (field_4375 > 0 && var1 < arg2) {
                    field_4375--;
                    field_4376 &= field_4357 - 1;
                    field_4366 &= field_4357 - 1;
                    arg0[arg1 + var1++] = field_4365![field_4366++] = field_4365![field_4376++];
                }
            } else {
                while (field_4375 > 0 && var1 < arg2) {
                    field_4375--;
                    field_4366 &= field_4357 - 1;
                    method_4175(8);
                    arg0[arg1 + var1++] = field_4365![field_4366++] = method_4176(8);
                    method_4177(8);
                }
                if (field_4375 == 0) {
                    field_4373 = -1;
                }
            }
            if (var1 == arg2) {
                return var1;
            }
        }
        if (field_4373 == -1) {
            if (field_4374) {
                break;
            }
            method_4175(1);
            if (method_4176(1) != 0) {
                field_4374 = true;
            }
            method_4177(1);
            method_4175(2);
            field_4373 = method_4176(2);
            method_4177(2);
            field_4377 = null;
            field_4375 = 0;
        }
        const selector = field_4373;
        if (selector === 0) {
            var2 = method_4179(arg0, arg1 + var1, arg2 - var1);
        } else if (selector === 1) {
            if (field_4377 != null) {
                var2 = method_4178(arg0, arg1 + var1, arg2 - var1);
            } else {
                var2 = method_4180(arg0, arg1 + var1, arg2 - var1);
            }
        } else if (selector === 2) {
            if (field_4377 != null) {
                var2 = method_4178(arg0, arg1 + var1, arg2 - var1);
            } else {
                var2 = method_4181(arg0, arg1 + var1, arg2 - var1);
            }
        } else {
            var2 = -1;
        }
        if (var2 == -1) {
            if (field_4374) {
                return 0;
            }
            return -1;
        }
        var1 += var2;
    }
    return var1;
};
