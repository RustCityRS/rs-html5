// 858 obf: h.gew.N
let method_6232: () => void;
// 858 obf: h.gew.E
let method_6233: (arg0: number[], arg1: number, arg2: number) => number;

// 858 obf: h.gew.n
const field_8268 = 32768;
// 858 obf: h.gew.x
const field_8269 = 0;
// 858 obf: h.gew.F
const field_8270 = 1;
// 858 obf: h.gew.i
const field_8271 = 2;
// 858 obf: h.gew.S
const field_8272 = 9;
// 858 obf: h.gew.h
const field_8273 = 6;
// 858 obf: h.gew.t
const field_8274 = 32768;
// 858 obf: h.gew.a
const field_8275 = 64;
// 858 obf: h.gew.C
let field_8276: Uint8Array | null = null;
// 858 obf: h.gew.k
let field_8277: number;
// 858 obf: h.gew.Q
let field_8278: unknown = null;
// 858 obf: h.gew.b
let field_8279: unknown;
// 858 obf: h.gew.K
let field_8280: number;
let field_8281: number;
// 858 obf: h.gew.s
let field_8282: number;
// 858 obf: h.gew.r
let field_8283: number;
// 858 obf: h.gew.U
let field_8284: number;
// 858 obf: h.gew.M
let field_8285: boolean;
// 858 obf: h.gew.T
let field_8286: number;
// 858 obf: h.gew.y
let field_8287: number;
// 858 obf: h.gew.m
let field_8288: {
    // 858 obf: h.list
    list: { b: number; n: number }[];
} | null;
let field_8289: {
    // 858 obf: h.list
    list: unknown[];
};
// 858 obf: h.gew.f
let field_8290: number;
let field_8291: number;
// 858 obf: h.gew.B
let field_8292: Uint8Array | null;
// 858 obf: h.gew.D
let field_8293: number;
// 858 obf: h.gew.q
let field_8294: number;
// 858 obf: h.gew.P
const field_8295 = new Array<number>(0, 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047, 4095, 8191, 16383, 32767, 65535);
// 858 obf: h.gew.c
const field_8296 = new Array<number>(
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
// 858 obf: h.gew.J
const field_8297 = new Array<number>(0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 99, 99);
// 858 obf: h.gew.G
const field_8298 = new Array<number>(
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
// 858 obf: h.gew.z
const field_8299 = new Array<number>(0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13);
// 858 obf: h.gew.p
const field_8300 = new Array<number>(16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15);
// 858 obf: h.gew.L
// 858 obf: h.gew
export class Inflater {
    private constructor() {}

    // 858 obf: h.gew.I
    // 858 obf: h.gew._dgh
    static inflate(arg0: ArrayBuffer, arg1: ArrayBuffer, arg2: number): void {
        method_6232();
        field_8292 = new Uint8Array(arg1);
        field_8293 = arg2;
        if (field_8292[arg2] != 31 || field_8292[arg2 + 1] != 139) {
            throw new Error('3068 ');
        }
        field_8293 += 10;
        field_8294 = arg1.byteLength - 4;
        const var1 = new Array<number>(1024);
        const var2 = new Uint8Array(arg0);
        let var3 = method_6233(var1, 0, var1.length);
        let var4 = 0;
        let var5 = 0;
        while (var3 > 0) {
            for (var4 = 0; var4 < var3; var4++) {
                var2[var5++] = var1[var4];
            }
            var3 = method_6233(var1, 0, var1.length);
        }
        field_8292 = null;
    }
}

// 858 obf: h.gew.l
const method_6235 = (arg0: number[], arg1: number, arg2: number, arg3: number[] | null, arg4: number[] | null, arg5: number) => {
    const var1 = {
        field_8128: 16,
        field_8129: 288,
        status: 0,
        root: null,
        m: 0
    };

    const var2 = new Array<number>(var1.field_8128 + 1);

    let var3: number;

    let var4: number;
    let var5: number;

    const var6 = new Array<number>(var1.field_8128 + 1);

    const var7 = {
        e: 0,
        b: 0,
        n: 0,
        t: null
    };
    const var8 = new Array<
        { e: number; b: number; n: number; t: { e: number; b: number; n: number; t: unknown[] | null }[] | null }[] | null
    >(var1.field_8128);
    const var9 = new Array<number>(var1.field_8129);

    const var10 = new Array<number>(var1.field_8128 + 1);

    let var11: number;

    let var12: {
        // 858 obf: h.next
        next: { next: null; list: null } | null;
        // 858 obf: h.list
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
    const var13 = arg1 > 256 ? arg0[256] : var1.field_8128;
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
    for (var5 = 1; var5 <= var1.field_8128; var5++) {
        if (var2[var5] != 0) {
            break;
        }
    }
    let var16 = var5;
    if (arg5 < var5) {
        arg5 = var5;
    }
    for (var4 = var1.field_8128; var4 != 0; var4--) {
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

// 858 obf: h.gew.e
const method_6236 = (): number => {
    if (field_8294 == field_8293) {
        return -1;
    }
    return field_8292![field_8293++] & 255;
};

// 858 obf: h.gew.R
const method_6237 = (arg0: number): void => {
    while (field_8283 < arg0) {
        field_8282 |= method_6236() << field_8283;
        field_8283 += 8;
    }
};

// 858 obf: h.gew.u
const method_6238 = (arg0: number): number => field_8282 & field_8295[arg0];

// 858 obf: h.gew.d
const method_6239 = (arg0: number): void => {
    field_8282 >>= arg0;
    field_8283 -= arg0;
};

// 858 obf: h.gew.g
const method_6240 = (arg0: number[], arg1: number, arg2: number): number => {
    if (arg2 == 0) {
        return 0;
    }
    let var1 = 0;
    for (;;) {
        method_6237(field_8290);
        let var2 = field_8288!.list[method_6238(field_8290)] as {
            // 858 obf: h.e
            e: number;
            // 858 obf: h.b
            b: number;
            // 858 obf: h.t
            t: unknown[];
            // 858 obf: h.n
            n: number;
        };
        let var3 = var2.e;
        while (var3 > 16) {
            if (var3 == 99) {
                return -1;
            }
            method_6239(var2.b);
            var3 -= 16;
            method_6237(var3);
            var2 = var2.t[method_6238(var3)] as {
                // 858 obf: h.e
                e: number;
                // 858 obf: h.b
                b: number;
                // 858 obf: h.t
                t: unknown[];
                // 858 obf: h.n
                n: number;
            };
            var3 = var2.e;
        }
        method_6239(var2.b);
        if (var3 == 16) {
            field_8277 &= field_8268 - 1;
            arg0[arg1 + var1++] = field_8276![field_8277++] = var2.n;
            if (var1 == arg2) {
                return arg2;
            }
            continue;
        }
        if (var3 == 15) {
            break;
        }
        method_6237(var3);
        field_8286 = var2.n + method_6238(var3);
        method_6239(var3);
        method_6237(field_8291);
        var2 = field_8289.list[method_6238(field_8291)] as {
            // 858 obf: h.e
            e: number;
            // 858 obf: h.b
            b: number;
            // 858 obf: h.t
            t: unknown[];
            // 858 obf: h.n
            n: number;
        };
        var3 = var2.e;
        while (var3 > 16) {
            if (var3 == 99) {
                return -1;
            }
            method_6239(var2.b);
            var3 -= 16;
            method_6237(var3);
            var2 = var2.t[method_6238(var3)] as {
                // 858 obf: h.e
                e: number;
                // 858 obf: h.b
                b: number;
                // 858 obf: h.t
                t: unknown[];
                // 858 obf: h.n
                n: number;
            };
            var3 = var2.e;
        }
        method_6239(var2.b);
        method_6237(var3);
        field_8287 = field_8277 - var2.n - method_6238(var3);
        method_6239(var3);
        while (field_8286 > 0 && var1 < arg2) {
            field_8286--;
            field_8287 &= field_8268 - 1;
            field_8277 &= field_8268 - 1;
            arg0[arg1 + var1++] = field_8276![field_8277++] = field_8276![field_8287++];
        }
        if (var1 == arg2) {
            return arg2;
        }
    }
    field_8284 = -1;
    return var1;
};

// 858 obf: h.gew.v
const method_6241 = (arg0: number[], arg1: number, arg2: number): number => {
    let var1 = field_8283 & 7;
    method_6239(var1);
    method_6237(16);
    var1 = method_6238(16);
    method_6239(16);
    method_6237(16);
    if (var1 != (~field_8282 & 65535)) {
        return -1;
    }
    method_6239(16);
    field_8286 = var1;
    var1 = 0;
    while (field_8286 > 0 && var1 < arg2) {
        field_8286--;
        field_8277 &= field_8268 - 1;
        method_6237(8);
        arg0[arg1 + var1++] = field_8276![field_8277++] = method_6238(8);
        method_6239(8);
    }
    if (field_8286 == 0) {
        field_8284 = -1;
    }
    return var1;
};

// 858 obf: h.gew.H
const method_6242 = (arg0: number[], arg1: number, arg2: number): number => {
    if (field_8278 == null) {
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
        field_8280 = 7;
        let var3:
            | {
                  // 858 obf: h.status
                  status: number;
                  // 858 obf: h.root
                  root: unknown;
                  // 858 obf: h.m
                  m: number;
              }
            | undefined = method_6235(var2, 288, 257, field_8296, field_8297, field_8280);
        if (var3!.status != 0) {
            return -1;
        }
        field_8278 = var3!.root;
        field_8280 = var3!.m;
        for (var1 = 0; var1 < 30; var1++) {
            var2[var1] = 5;
        }
        field_8281 = 5;
        var3 = method_6235(var2, 30, 0, field_8298, field_8299, field_8281);
        if (var3!.status > 1) {
            field_8278 = null;
            return -1;
        }
        field_8279 = var3!.root;
        field_8281 = var3!.m;
    }
    field_8288 = field_8278 as {
        // 858 obf: h.list
        list: { b: number; n: number }[];
    } | null;
    field_8289 = field_8279 as {
        // 858 obf: h.list
        list: unknown[];
    };
    field_8290 = field_8280;
    field_8291 = field_8281;
    return method_6240(arg0, arg1, arg2);
};

// 858 obf: h.gew.A
const method_6243 = (arg0: number[], arg1: number, arg2: number): number => {
    let var1: number;
    let var2: number;
    let var3: number;

    const var4 = new Array<number>(316);

    for (var1 = 0; var1 < var4.length; var1++) {
        var4[var1] = 0;
    }
    method_6237(5);
    const var5 = 257 + method_6238(5);
    method_6239(5);
    method_6237(5);
    const var6 = 1 + method_6238(5);
    method_6239(5);
    method_6237(4);
    const var7 = 4 + method_6238(4);
    method_6239(4);
    if (var5 > 286 || var6 > 30) {
        return -1;
    }
    for (var2 = 0; var2 < var7; var2++) {
        method_6237(3);
        var4[field_8300[var2]] = method_6238(3);
        method_6239(3);
    }
    for (; var2 < 19; var2++) {
        var4[field_8300[var2]] = 0;
    }
    field_8290 = 7;
    let var8:
        | {
              // 858 obf: h.status
              status: number;
              // 858 obf: h.root
              root: unknown;
              // 858 obf: h.m
              m: number;
          }
        | undefined = method_6235(var4, 19, 19, null, null, field_8290);
    if (var8!.status != 0) {
        return -1;
    }
    field_8288 = var8!.root as {
        // 858 obf: h.list
        list: { b: number; n: number }[];
    } | null;
    field_8290 = var8!.m;
    const var9 = var5 + var6;
    var1 = var3 = 0;
    while (var1 < var9) {
        method_6237(field_8290);
        const var10: {
            // 858 obf: h.b
            b: number;
            // 858 obf: h.n
            n: number;
        } = field_8288!.list[method_6238(field_8290)];
        var2 = var10.b;
        method_6239(var2);
        var2 = var10.n;
        if (var2 < 16) {
            var4[var1++] = var3 = var2;
        } else if (var2 == 16) {
            method_6237(2);
            var2 = 3 + method_6238(2);
            method_6239(2);
            if (var1 + var2 > var9) {
                return -1;
            }
            while (var2-- > 0) {
                var4[var1++] = var3;
            }
        } else if (var2 == 17) {
            method_6237(3);
            var2 = 3 + method_6238(3);
            method_6239(3);
            if (var1 + var2 > var9) {
                return -1;
            }
            while (var2-- > 0) {
                var4[var1++] = 0;
            }
            var3 = 0;
        } else {
            method_6237(7);
            var2 = 11 + method_6238(7);
            method_6239(7);
            if (var1 + var2 > var9) {
                return -1;
            }
            while (var2-- > 0) {
                var4[var1++] = 0;
            }
            var3 = 0;
        }
    }
    field_8290 = field_8272;
    var8 = method_6235(var4, var5, 257, field_8296, field_8297, field_8290);
    if (field_8290 == 0) {
        var8!.status = 1;
    }
    if (var8!.status != 0) {
        if (var8!.status == 1) {
        }
        return -1;
    }
    field_8288 = var8!.root as {
        // 858 obf: h.list
        list: { b: number; n: number }[];
    } | null;
    field_8290 = var8!.m;
    for (var1 = 0; var1 < var6; var1++) {
        var4[var1] = var4[var1 + var5];
    }
    field_8291 = field_8273;
    var8 = method_6235(var4, var6, 0, field_8298, field_8299, field_8291);
    field_8289 = var8!.root as {
        // 858 obf: h.list
        list: unknown[];
    };
    field_8291 = var8!.m;
    if (field_8291 == 0 && var5 > 257) {
        return -1;
    }
    if (var8!.status == 1) {
    }
    if (var8!.status != 0) {
        return -1;
    }
    return method_6240(arg0, arg1, arg2);
};

// 858 obf: h.gew.N
method_6232 = (): void => {
    if (field_8276 === null) {
        field_8276 = new Uint8Array(new ArrayBuffer(2 * field_8268));
    }
    field_8277 = 0;
    field_8282 = 0;
    field_8283 = 0;
    field_8284 = -1;
    field_8285 = false;
    field_8286 = field_8287 = 0;
    field_8288 = null;
};

// 858 obf: h.gew.E
method_6233 = (arg0: number[], arg1: number, arg2: number): number => {
    let var2: number;
    let var1 = 0;
    while (var1 < arg2) {
        if (field_8285 && field_8284 == -1) {
            return var1;
        }
        if (field_8286 > 0) {
            if (field_8284 != field_8269) {
                while (field_8286 > 0 && var1 < arg2) {
                    field_8286--;
                    field_8287 &= field_8268 - 1;
                    field_8277 &= field_8268 - 1;
                    arg0[arg1 + var1++] = field_8276![field_8277++] = field_8276![field_8287++];
                }
            } else {
                while (field_8286 > 0 && var1 < arg2) {
                    field_8286--;
                    field_8277 &= field_8268 - 1;
                    method_6237(8);
                    arg0[arg1 + var1++] = field_8276![field_8277++] = method_6238(8);
                    method_6239(8);
                }
                if (field_8286 == 0) {
                    field_8284 = -1;
                }
            }
            if (var1 == arg2) {
                return var1;
            }
        }
        if (field_8284 == -1) {
            if (field_8285) {
                break;
            }
            method_6237(1);
            if (method_6238(1) != 0) {
                field_8285 = true;
            }
            method_6239(1);
            method_6237(2);
            field_8284 = method_6238(2);
            method_6239(2);
            field_8288 = null;
            field_8286 = 0;
        }
        const selector = field_8284;
        if (selector === 0) {
            var2 = method_6241(arg0, arg1 + var1, arg2 - var1);
        } else if (selector === 1) {
            if (field_8288 != null) {
                var2 = method_6240(arg0, arg1 + var1, arg2 - var1);
            } else {
                var2 = method_6242(arg0, arg1 + var1, arg2 - var1);
            }
        } else if (selector === 2) {
            if (field_8288 != null) {
                var2 = method_6240(arg0, arg1 + var1, arg2 - var1);
            } else {
                var2 = method_6243(arg0, arg1 + var1, arg2 - var1);
            }
        } else {
            var2 = -1;
        }
        if (var2 == -1) {
            if (field_8285) {
                return 0;
            }
            return -1;
        }
        var1 += var2;
    }
    return var1;
};
