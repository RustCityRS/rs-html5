// 855 obf: bootstrap.ug.P
let method_4552: () => void;
// 855 obf: bootstrap.ug.H
let method_4553: (arg0: number[], arg1: number, arg2: number) => number;

// 855 obf: bootstrap.ug.q
const field_5308 = 32768;
// 855 obf: bootstrap.ug.A
const field_5309 = 0;
// 855 obf: bootstrap.ug.I
const field_5310 = 1;
// 855 obf: bootstrap.ug.j
const field_5311 = 2;
// 855 obf: bootstrap.ug.V
const field_5312 = 9;
// 855 obf: bootstrap.ug.i
const field_5313 = 6;
// 855 obf: bootstrap.ug.x
const field_5314 = 32768;
// 855 obf: bootstrap.ug.a
const field_5315 = 64;
// 855 obf: bootstrap.ug.F
let field_5316: Uint8Array | null = null;
// 855 obf: bootstrap.ug.m
let field_5317: number;
// 855 obf: bootstrap.ug.S
let field_5318: unknown = null;
// 855 obf: bootstrap.ug.b
let field_5319: unknown;
// 855 obf: bootstrap.ug.M
let field_5320: number;
let field_5321: number;
// 855 obf: bootstrap.ug.v
let field_5322: number;
// 855 obf: bootstrap.ug.u
let field_5323: number;
// 855 obf: bootstrap.ug.X
let field_5324: number;
// 855 obf: bootstrap.ug.O
let field_5325: boolean;
// 855 obf: bootstrap.ug.W
let field_5326: number;
// 855 obf: bootstrap.ug.B
let field_5327: number;
// 855 obf: bootstrap.ug.o
let field_5328: {
    // 855 obf: bootstrap.list
    list: { b: number; n: number }[];
} | null;
let field_5329: {
    // 855 obf: bootstrap.list
    list: unknown[];
};
// 855 obf: bootstrap.ug.g
let field_5330: number;
let field_5331: number;
// 855 obf: bootstrap.ug.E
let field_5332: Uint8Array | null;
// 855 obf: bootstrap.ug.G
let field_5333: number;
// 855 obf: bootstrap.ug.t
let field_5334: number;
// 855 obf: bootstrap.ug.R
const field_5335 = new Array<number>(0, 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047, 4095, 8191, 16383, 32767, 65535);
// 855 obf: bootstrap.ug.c
const field_5336 = new Array<number>(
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
// 855 obf: bootstrap.ug.L
const field_5337 = new Array<number>(0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 99, 99);
// 855 obf: bootstrap.ug.J
const field_5338 = new Array<number>(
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
// 855 obf: bootstrap.ug.C
const field_5339 = new Array<number>(0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13);
// 855 obf: bootstrap.ug.s
const field_5340 = new Array<number>(16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15);
// 855 obf: bootstrap.ug.N
// 855 obf: bootstrap.ug
export class Inflater {
    private constructor() {}

    // 855 obf: bootstrap.ug.U
    // 855 obf: bootstrap.ug._cyg
    static inflate(arg0: ArrayBuffer, arg1: ArrayBuffer, arg2: number): void {
        method_4552();
        field_5332 = new Uint8Array(arg1);
        field_5333 = arg2;
        if (field_5332[arg2] != 31 || field_5332[arg2 + 1] != 139) {
            throw new Error('853 ');
        }
        field_5333 += 10;
        field_5334 = arg1.byteLength - 4;
        const var1 = new Array<number>(1024);
        const var2 = new Uint8Array(arg0);
        let var3 = method_4553(var1, 0, var1.length);
        let var4 = 0;
        let var5 = 0;
        while (var3 > 0) {
            for (var4 = 0; var4 < var3; var4++) {
                var2[var5++] = var1[var4];
            }
            var3 = method_4553(var1, 0, var1.length);
        }
        field_5332 = null;
    }
}

// 855 obf: bootstrap.ug.n
const method_4555 = (arg0: number[], arg1: number, arg2: number, arg3: number[] | null, arg4: number[] | null, arg5: number) => {
    const var1 = {
        field_1772: 16,
        field_1773: 288,
        status: 0,
        root: null,
        m: 0
    };

    const var2 = new Array<number>(var1.field_1772 + 1);

    let var3: number;

    let var4: number;
    let var5: number;

    const var6 = new Array<number>(var1.field_1772 + 1);

    const var7 = {
        e: 0,
        b: 0,
        n: 0,
        t: null
    };
    const var8 = new Array<
        { e: number; b: number; n: number; t: { e: number; b: number; n: number; t: unknown[] | null }[] | null }[] | null
    >(var1.field_1772);
    const var9 = new Array<number>(var1.field_1773);

    const var10 = new Array<number>(var1.field_1772 + 1);

    let var11: number;

    let var12: {
        // 855 obf: bootstrap.next
        next: { next: null; list: null } | null;
        // 855 obf: bootstrap.list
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
    const var13 = arg1 > 256 ? arg0[256] : var1.field_1772;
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
    for (var5 = 1; var5 <= var1.field_1772; var5++) {
        if (var2[var5] != 0) {
            break;
        }
    }
    let var16 = var5;
    if (arg5 < var5) {
        arg5 = var5;
    }
    for (var4 = var1.field_1772; var4 != 0; var4--) {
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

// 855 obf: bootstrap.ug.e
const method_4556 = (): number => {
    if (field_5334 == field_5333) {
        return -1;
    }
    return field_5332![field_5333++] & 255;
};

// 855 obf: bootstrap.ug.T
const method_4557 = (arg0: number): void => {
    while (field_5323 < arg0) {
        field_5322 |= method_4556() << field_5323;
        field_5323 += 8;
    }
};

// 855 obf: bootstrap.ug.y
const method_4558 = (arg0: number): number => field_5322 & field_5335[arg0];

// 855 obf: bootstrap.ug.d
const method_4559 = (arg0: number): void => {
    field_5322 >>= arg0;
    field_5323 -= arg0;
};

// 855 obf: bootstrap.ug.h
const method_4560 = (arg0: number[], arg1: number, arg2: number): number => {
    if (arg2 == 0) {
        return 0;
    }
    let var1 = 0;
    for (;;) {
        method_4557(field_5330);
        let var2 = field_5328!.list[method_4558(field_5330)] as {
            // 855 obf: bootstrap.e
            e: number;
            // 855 obf: bootstrap.b
            b: number;
            // 855 obf: bootstrap.t
            t: unknown[];
            // 855 obf: bootstrap.n
            n: number;
        };
        let var3 = var2.e;
        while (var3 > 16) {
            if (var3 == 99) {
                return -1;
            }
            method_4559(var2.b);
            var3 -= 16;
            method_4557(var3);
            var2 = var2.t[method_4558(var3)] as {
                // 855 obf: bootstrap.e
                e: number;
                // 855 obf: bootstrap.b
                b: number;
                // 855 obf: bootstrap.t
                t: unknown[];
                // 855 obf: bootstrap.n
                n: number;
            };
            var3 = var2.e;
        }
        method_4559(var2.b);
        if (var3 == 16) {
            field_5317 &= field_5308 - 1;
            arg0[arg1 + var1++] = field_5316![field_5317++] = var2.n;
            if (var1 == arg2) {
                return arg2;
            }
            continue;
        }
        if (var3 == 15) {
            break;
        }
        method_4557(var3);
        field_5326 = var2.n + method_4558(var3);
        method_4559(var3);
        method_4557(field_5331);
        var2 = field_5329.list[method_4558(field_5331)] as {
            // 855 obf: bootstrap.e
            e: number;
            // 855 obf: bootstrap.b
            b: number;
            // 855 obf: bootstrap.t
            t: unknown[];
            // 855 obf: bootstrap.n
            n: number;
        };
        var3 = var2.e;
        while (var3 > 16) {
            if (var3 == 99) {
                return -1;
            }
            method_4559(var2.b);
            var3 -= 16;
            method_4557(var3);
            var2 = var2.t[method_4558(var3)] as {
                // 855 obf: bootstrap.e
                e: number;
                // 855 obf: bootstrap.b
                b: number;
                // 855 obf: bootstrap.t
                t: unknown[];
                // 855 obf: bootstrap.n
                n: number;
            };
            var3 = var2.e;
        }
        method_4559(var2.b);
        method_4557(var3);
        field_5327 = field_5317 - var2.n - method_4558(var3);
        method_4559(var3);
        while (field_5326 > 0 && var1 < arg2) {
            field_5326--;
            field_5327 &= field_5308 - 1;
            field_5317 &= field_5308 - 1;
            arg0[arg1 + var1++] = field_5316![field_5317++] = field_5316![field_5327++];
        }
        if (var1 == arg2) {
            return arg2;
        }
    }
    field_5324 = -1;
    return var1;
};

// 855 obf: bootstrap.ug.z
const method_4561 = (arg0: number[], arg1: number, arg2: number): number => {
    let var1 = field_5323 & 7;
    method_4559(var1);
    method_4557(16);
    var1 = method_4558(16);
    method_4559(16);
    method_4557(16);
    if (var1 != (~field_5322 & 65535)) {
        return -1;
    }
    method_4559(16);
    field_5326 = var1;
    var1 = 0;
    while (field_5326 > 0 && var1 < arg2) {
        field_5326--;
        field_5317 &= field_5308 - 1;
        method_4557(8);
        arg0[arg1 + var1++] = field_5316![field_5317++] = method_4558(8);
        method_4559(8);
    }
    if (field_5326 == 0) {
        field_5324 = -1;
    }
    return var1;
};

// 855 obf: bootstrap.ug.K
const method_4562 = (arg0: number[], arg1: number, arg2: number): number => {
    if (field_5318 == null) {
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
        field_5320 = 7;
        let var3:
            | {
                  // 855 obf: bootstrap.status
                  status: number;
                  // 855 obf: bootstrap.root
                  root: unknown;
                  // 855 obf: bootstrap.m
                  m: number;
              }
            | undefined = method_4555(var2, 288, 257, field_5336, field_5337, field_5320);
        if (var3!.status != 0) {
            return -1;
        }
        field_5318 = var3!.root;
        field_5320 = var3!.m;
        for (var1 = 0; var1 < 30; var1++) {
            var2[var1] = 5;
        }
        field_5321 = 5;
        var3 = method_4555(var2, 30, 0, field_5338, field_5339, field_5321);
        if (var3!.status > 1) {
            field_5318 = null;
            return -1;
        }
        field_5319 = var3!.root;
        field_5321 = var3!.m;
    }
    field_5328 = field_5318 as {
        // 855 obf: bootstrap.list
        list: { b: number; n: number }[];
    } | null;
    field_5329 = field_5319 as {
        // 855 obf: bootstrap.list
        list: unknown[];
    };
    field_5330 = field_5320;
    field_5331 = field_5321;
    return method_4560(arg0, arg1, arg2);
};

// 855 obf: bootstrap.ug.D
const method_4563 = (arg0: number[], arg1: number, arg2: number): number => {
    let var1: number;
    let var2: number;
    let var3: number;

    const var4 = new Array<number>(316);

    for (var1 = 0; var1 < var4.length; var1++) {
        var4[var1] = 0;
    }
    method_4557(5);
    const var5 = 257 + method_4558(5);
    method_4559(5);
    method_4557(5);
    const var6 = 1 + method_4558(5);
    method_4559(5);
    method_4557(4);
    const var7 = 4 + method_4558(4);
    method_4559(4);
    if (var5 > 286 || var6 > 30) {
        return -1;
    }
    for (var2 = 0; var2 < var7; var2++) {
        method_4557(3);
        var4[field_5340[var2]] = method_4558(3);
        method_4559(3);
    }
    for (; var2 < 19; var2++) {
        var4[field_5340[var2]] = 0;
    }
    field_5330 = 7;
    let var8:
        | {
              // 855 obf: bootstrap.status
              status: number;
              // 855 obf: bootstrap.root
              root: unknown;
              // 855 obf: bootstrap.m
              m: number;
          }
        | undefined = method_4555(var4, 19, 19, null, null, field_5330);
    if (var8!.status != 0) {
        return -1;
    }
    field_5328 = var8!.root as {
        // 855 obf: bootstrap.list
        list: { b: number; n: number }[];
    } | null;
    field_5330 = var8!.m;
    const var9 = var5 + var6;
    var1 = var3 = 0;
    while (var1 < var9) {
        method_4557(field_5330);
        const var10: {
            // 855 obf: bootstrap.b
            b: number;
            // 855 obf: bootstrap.n
            n: number;
        } = field_5328!.list[method_4558(field_5330)];
        var2 = var10.b;
        method_4559(var2);
        var2 = var10.n;
        if (var2 < 16) {
            var4[var1++] = var3 = var2;
        } else if (var2 == 16) {
            method_4557(2);
            var2 = 3 + method_4558(2);
            method_4559(2);
            if (var1 + var2 > var9) {
                return -1;
            }
            while (var2-- > 0) {
                var4[var1++] = var3;
            }
        } else if (var2 == 17) {
            method_4557(3);
            var2 = 3 + method_4558(3);
            method_4559(3);
            if (var1 + var2 > var9) {
                return -1;
            }
            while (var2-- > 0) {
                var4[var1++] = 0;
            }
            var3 = 0;
        } else {
            method_4557(7);
            var2 = 11 + method_4558(7);
            method_4559(7);
            if (var1 + var2 > var9) {
                return -1;
            }
            while (var2-- > 0) {
                var4[var1++] = 0;
            }
            var3 = 0;
        }
    }
    field_5330 = field_5312;
    var8 = method_4555(var4, var5, 257, field_5336, field_5337, field_5330);
    if (field_5330 == 0) {
        var8!.status = 1;
    }
    if (var8!.status != 0) {
        if (var8!.status == 1) {
        }
        return -1;
    }
    field_5328 = var8!.root as {
        // 855 obf: bootstrap.list
        list: { b: number; n: number }[];
    } | null;
    field_5330 = var8!.m;
    for (var1 = 0; var1 < var6; var1++) {
        var4[var1] = var4[var1 + var5];
    }
    field_5331 = field_5313;
    var8 = method_4555(var4, var6, 0, field_5338, field_5339, field_5331);
    field_5329 = var8!.root as {
        // 855 obf: bootstrap.list
        list: unknown[];
    };
    field_5331 = var8!.m;
    if (field_5331 == 0 && var5 > 257) {
        return -1;
    }
    if (var8!.status == 1) {
    }
    if (var8!.status != 0) {
        return -1;
    }
    return method_4560(arg0, arg1, arg2);
};

// 855 obf: bootstrap.ug.P
method_4552 = (): void => {
    if (field_5316 === null) {
        field_5316 = new Uint8Array(new ArrayBuffer(2 * field_5308));
    }
    field_5317 = 0;
    field_5322 = 0;
    field_5323 = 0;
    field_5324 = -1;
    field_5325 = false;
    field_5326 = field_5327 = 0;
    field_5328 = null;
};

// 855 obf: bootstrap.ug.H
method_4553 = (arg0: number[], arg1: number, arg2: number): number => {
    let var2: number;
    let var1 = 0;
    while (var1 < arg2) {
        if (field_5325 && field_5324 == -1) {
            return var1;
        }
        if (field_5326 > 0) {
            if (field_5324 != field_5309) {
                while (field_5326 > 0 && var1 < arg2) {
                    field_5326--;
                    field_5327 &= field_5308 - 1;
                    field_5317 &= field_5308 - 1;
                    arg0[arg1 + var1++] = field_5316![field_5317++] = field_5316![field_5327++];
                }
            } else {
                while (field_5326 > 0 && var1 < arg2) {
                    field_5326--;
                    field_5317 &= field_5308 - 1;
                    method_4557(8);
                    arg0[arg1 + var1++] = field_5316![field_5317++] = method_4558(8);
                    method_4559(8);
                }
                if (field_5326 == 0) {
                    field_5324 = -1;
                }
            }
            if (var1 == arg2) {
                return var1;
            }
        }
        if (field_5324 == -1) {
            if (field_5325) {
                break;
            }
            method_4557(1);
            if (method_4558(1) != 0) {
                field_5325 = true;
            }
            method_4559(1);
            method_4557(2);
            field_5324 = method_4558(2);
            method_4559(2);
            field_5328 = null;
            field_5326 = 0;
        }
        const selector = field_5324;
        if (selector === 0) {
            var2 = method_4561(arg0, arg1 + var1, arg2 - var1);
        } else if (selector === 1) {
            if (field_5328 != null) {
                var2 = method_4560(arg0, arg1 + var1, arg2 - var1);
            } else {
                var2 = method_4562(arg0, arg1 + var1, arg2 - var1);
            }
        } else if (selector === 2) {
            if (field_5328 != null) {
                var2 = method_4560(arg0, arg1 + var1, arg2 - var1);
            } else {
                var2 = method_4563(arg0, arg1 + var1, arg2 - var1);
            }
        } else {
            var2 = -1;
        }
        if (var2 == -1) {
            if (field_5325) {
                return 0;
            }
            return -1;
        }
        var1 += var2;
    }
    return var1;
};
