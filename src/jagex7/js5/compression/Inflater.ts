// 831 obf: bootstrap.wo.Q
let method_4473: () => void;
// 831 obf: bootstrap.wo.H
let method_4474: (arg0: number[], arg1: number, arg2: number) => number;

// 831 obf: bootstrap.wo.q
const field_5179 = 32768;
// 831 obf: bootstrap.wo.A
const field_5180 = 0;
// 831 obf: bootstrap.wo.I
const field_5181 = 1;
// 831 obf: bootstrap.wo.j
const field_5182 = 2;
// 831 obf: bootstrap.wo.V
const field_5183 = 9;
// 831 obf: bootstrap.wo.i
const field_5184 = 6;
// 831 obf: bootstrap.wo.x
const field_5185 = 32768;
// 831 obf: bootstrap.wo.a
const field_5186 = 64;
// 831 obf: bootstrap.wo.F
let field_5187: Uint8Array | null = null;
// 831 obf: bootstrap.wo.m
let field_5188: number;
// 831 obf: bootstrap.wo.T
let field_5189: unknown = null;
// 831 obf: bootstrap.wo.b
let field_5190: unknown;
// 831 obf: bootstrap.wo.M
let field_5191: number;
let field_5192: number;
// 831 obf: bootstrap.wo.v
let field_5193: number;
// 831 obf: bootstrap.wo.u
let field_5194: number;
// 831 obf: bootstrap.wo.X
let field_5195: number;
// 831 obf: bootstrap.wo.P
let field_5196: boolean;
// 831 obf: bootstrap.wo.W
let field_5197: number;
// 831 obf: bootstrap.wo.B
let field_5198: number;
// 831 obf: bootstrap.wo.o
let field_5199: {
    // 831 obf: bootstrap.list
    list: { b: number; n: number }[];
} | null;
let field_5200: {
    // 831 obf: bootstrap.list
    list: unknown[];
};
// 831 obf: bootstrap.wo.g
let field_5201: number;
let field_5202: number;
// 831 obf: bootstrap.wo.E
let field_5203: Uint8Array | null;
// 831 obf: bootstrap.wo.G
let field_5204: number;
// 831 obf: bootstrap.wo.t
let field_5205: number;
// 831 obf: bootstrap.wo.S
const field_5206 = new Array<number>(0, 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047, 4095, 8191, 16383, 32767, 65535);
// 831 obf: bootstrap.wo.c
const field_5207 = new Array<number>(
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
// 831 obf: bootstrap.wo.L
const field_5208 = new Array<number>(0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 99, 99);
// 831 obf: bootstrap.wo.J
const field_5209 = new Array<number>(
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
// 831 obf: bootstrap.wo.C
const field_5210 = new Array<number>(0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13);
// 831 obf: bootstrap.wo.s
const field_5211 = new Array<number>(16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15);
// 831 obf: bootstrap.wo.N
// 831 obf: bootstrap.wo
export class Inflater {
    private constructor() {}

    // 831 obf: bootstrap.wo.O
    // 831 obf: bootstrap.wo._cyt
    static inflate(arg0: ArrayBuffer, arg1: ArrayBuffer, arg2: number): void {
        method_4473();
        field_5203 = new Uint8Array(arg1);
        field_5204 = arg2;
        if (field_5203[arg2] != 31 || field_5203[arg2 + 1] != 139) {
            throw new Error('67 ');
        }
        field_5204 += 10;
        field_5205 = arg1.byteLength - 4;
        const var1 = new Array<number>(1024);
        const var2 = new Uint8Array(arg0);
        let var3 = method_4474(var1, 0, var1.length);
        let var4 = 0;
        let var5 = 0;
        while (var3 > 0) {
            for (var4 = 0; var4 < var3; var4++) {
                var2[var5++] = var1[var4];
            }
            var3 = method_4474(var1, 0, var1.length);
        }
        field_5203 = null;
    }
}

// 831 obf: bootstrap.wo.n
const method_4476 = (arg0: number[], arg1: number, arg2: number, arg3: number[] | null, arg4: number[] | null, arg5: number) => {
    const var1 = {
        field_1554: 16,
        field_1555: 288,
        status: 0,
        root: null,
        m: 0
    };

    const var2 = new Array<number>(var1.field_1554 + 1);

    let var3: number;

    let var4: number;
    let var5: number;

    const var6 = new Array<number>(var1.field_1554 + 1);

    const var7 = {
        e: 0,
        b: 0,
        n: 0,
        t: null
    };
    const var8 = new Array<
        { e: number; b: number; n: number; t: { e: number; b: number; n: number; t: unknown[] | null }[] | null }[] | null
    >(var1.field_1554);
    const var9 = new Array<number>(var1.field_1555);

    const var10 = new Array<number>(var1.field_1554 + 1);

    let var11: number;

    let var12: {
        // 831 obf: bootstrap.next
        next: { next: null; list: null } | null;
        // 831 obf: bootstrap.list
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
    const var13 = arg1 > 256 ? arg0[256] : var1.field_1554;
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
    for (var5 = 1; var5 <= var1.field_1554; var5++) {
        if (var2[var5] != 0) {
            break;
        }
    }
    let var16 = var5;
    if (arg5 < var5) {
        arg5 = var5;
    }
    for (var4 = var1.field_1554; var4 != 0; var4--) {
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

// 831 obf: bootstrap.wo.e
const method_4477 = (): number => {
    if (field_5205 == field_5204) {
        return -1;
    }
    return field_5203![field_5204++] & 255;
};

// 831 obf: bootstrap.wo.U
const method_4478 = (arg0: number): void => {
    while (field_5194 < arg0) {
        field_5193 |= method_4477() << field_5194;
        field_5194 += 8;
    }
};

// 831 obf: bootstrap.wo.y
const method_4479 = (arg0: number): number => field_5193 & field_5206[arg0];

// 831 obf: bootstrap.wo.d
const method_4480 = (arg0: number): void => {
    field_5193 >>= arg0;
    field_5194 -= arg0;
};

// 831 obf: bootstrap.wo.h
const method_4481 = (arg0: number[], arg1: number, arg2: number): number => {
    if (arg2 == 0) {
        return 0;
    }
    let var1 = 0;
    for (;;) {
        method_4478(field_5201);
        let var2 = field_5199!.list[method_4479(field_5201)] as {
            // 831 obf: bootstrap.e
            e: number;
            // 831 obf: bootstrap.b
            b: number;
            // 831 obf: bootstrap.t
            t: unknown[];
            // 831 obf: bootstrap.n
            n: number;
        };
        let var3 = var2.e;
        while (var3 > 16) {
            if (var3 == 99) {
                return -1;
            }
            method_4480(var2.b);
            var3 -= 16;
            method_4478(var3);
            var2 = var2.t[method_4479(var3)] as {
                // 831 obf: bootstrap.e
                e: number;
                // 831 obf: bootstrap.b
                b: number;
                // 831 obf: bootstrap.t
                t: unknown[];
                // 831 obf: bootstrap.n
                n: number;
            };
            var3 = var2.e;
        }
        method_4480(var2.b);
        if (var3 == 16) {
            field_5188 &= field_5179 - 1;
            arg0[arg1 + var1++] = field_5187![field_5188++] = var2.n;
            if (var1 == arg2) {
                return arg2;
            }
            continue;
        }
        if (var3 == 15) {
            break;
        }
        method_4478(var3);
        field_5197 = var2.n + method_4479(var3);
        method_4480(var3);
        method_4478(field_5202);
        var2 = field_5200.list[method_4479(field_5202)] as {
            // 831 obf: bootstrap.e
            e: number;
            // 831 obf: bootstrap.b
            b: number;
            // 831 obf: bootstrap.t
            t: unknown[];
            // 831 obf: bootstrap.n
            n: number;
        };
        var3 = var2.e;
        while (var3 > 16) {
            if (var3 == 99) {
                return -1;
            }
            method_4480(var2.b);
            var3 -= 16;
            method_4478(var3);
            var2 = var2.t[method_4479(var3)] as {
                // 831 obf: bootstrap.e
                e: number;
                // 831 obf: bootstrap.b
                b: number;
                // 831 obf: bootstrap.t
                t: unknown[];
                // 831 obf: bootstrap.n
                n: number;
            };
            var3 = var2.e;
        }
        method_4480(var2.b);
        method_4478(var3);
        field_5198 = field_5188 - var2.n - method_4479(var3);
        method_4480(var3);
        while (field_5197 > 0 && var1 < arg2) {
            field_5197--;
            field_5198 &= field_5179 - 1;
            field_5188 &= field_5179 - 1;
            arg0[arg1 + var1++] = field_5187![field_5188++] = field_5187![field_5198++];
        }
        if (var1 == arg2) {
            return arg2;
        }
    }
    field_5195 = -1;
    return var1;
};

// 831 obf: bootstrap.wo.z
const method_4482 = (arg0: number[], arg1: number, arg2: number): number => {
    let var1 = field_5194 & 7;
    method_4480(var1);
    method_4478(16);
    var1 = method_4479(16);
    method_4480(16);
    method_4478(16);
    if (var1 != (~field_5193 & 65535)) {
        return -1;
    }
    method_4480(16);
    field_5197 = var1;
    var1 = 0;
    while (field_5197 > 0 && var1 < arg2) {
        field_5197--;
        field_5188 &= field_5179 - 1;
        method_4478(8);
        arg0[arg1 + var1++] = field_5187![field_5188++] = method_4479(8);
        method_4480(8);
    }
    if (field_5197 == 0) {
        field_5195 = -1;
    }
    return var1;
};

// 831 obf: bootstrap.wo.K
const method_4483 = (arg0: number[], arg1: number, arg2: number): number => {
    if (field_5189 == null) {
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
        field_5191 = 7;
        let var3:
            | {
                  // 831 obf: bootstrap.status
                  status: number;
                  // 831 obf: bootstrap.root
                  root: unknown;
                  // 831 obf: bootstrap.m
                  m: number;
              }
            | undefined = method_4476(var2, 288, 257, field_5207, field_5208, field_5191);
        if (var3!.status != 0) {
            return -1;
        }
        field_5189 = var3!.root;
        field_5191 = var3!.m;
        for (var1 = 0; var1 < 30; var1++) {
            var2[var1] = 5;
        }
        field_5192 = 5;
        var3 = method_4476(var2, 30, 0, field_5209, field_5210, field_5192);
        if (var3!.status > 1) {
            field_5189 = null;
            return -1;
        }
        field_5190 = var3!.root;
        field_5192 = var3!.m;
    }
    field_5199 = field_5189 as {
        // 831 obf: bootstrap.list
        list: { b: number; n: number }[];
    } | null;
    field_5200 = field_5190 as {
        // 831 obf: bootstrap.list
        list: unknown[];
    };
    field_5201 = field_5191;
    field_5202 = field_5192;
    return method_4481(arg0, arg1, arg2);
};

// 831 obf: bootstrap.wo.D
const method_4484 = (arg0: number[], arg1: number, arg2: number): number => {
    let var1: number;
    let var2: number;
    let var3: number;

    const var4 = new Array<number>(316);

    for (var1 = 0; var1 < var4.length; var1++) {
        var4[var1] = 0;
    }
    method_4478(5);
    const var5 = 257 + method_4479(5);
    method_4480(5);
    method_4478(5);
    const var6 = 1 + method_4479(5);
    method_4480(5);
    method_4478(4);
    const var7 = 4 + method_4479(4);
    method_4480(4);
    if (var5 > 286 || var6 > 30) {
        return -1;
    }
    for (var2 = 0; var2 < var7; var2++) {
        method_4478(3);
        var4[field_5211[var2]] = method_4479(3);
        method_4480(3);
    }
    for (; var2 < 19; var2++) {
        var4[field_5211[var2]] = 0;
    }
    field_5201 = 7;
    let var8:
        | {
              // 831 obf: bootstrap.status
              status: number;
              // 831 obf: bootstrap.root
              root: unknown;
              // 831 obf: bootstrap.m
              m: number;
          }
        | undefined = method_4476(var4, 19, 19, null, null, field_5201);
    if (var8!.status != 0) {
        return -1;
    }
    field_5199 = var8!.root as {
        // 831 obf: bootstrap.list
        list: { b: number; n: number }[];
    } | null;
    field_5201 = var8!.m;
    const var9 = var5 + var6;
    var1 = var3 = 0;
    while (var1 < var9) {
        method_4478(field_5201);
        const var10: {
            // 831 obf: bootstrap.b
            b: number;
            // 831 obf: bootstrap.n
            n: number;
        } = field_5199!.list[method_4479(field_5201)];
        var2 = var10.b;
        method_4480(var2);
        var2 = var10.n;
        if (var2 < 16) {
            var4[var1++] = var3 = var2;
        } else if (var2 == 16) {
            method_4478(2);
            var2 = 3 + method_4479(2);
            method_4480(2);
            if (var1 + var2 > var9) {
                return -1;
            }
            while (var2-- > 0) {
                var4[var1++] = var3;
            }
        } else if (var2 == 17) {
            method_4478(3);
            var2 = 3 + method_4479(3);
            method_4480(3);
            if (var1 + var2 > var9) {
                return -1;
            }
            while (var2-- > 0) {
                var4[var1++] = 0;
            }
            var3 = 0;
        } else {
            method_4478(7);
            var2 = 11 + method_4479(7);
            method_4480(7);
            if (var1 + var2 > var9) {
                return -1;
            }
            while (var2-- > 0) {
                var4[var1++] = 0;
            }
            var3 = 0;
        }
    }
    field_5201 = field_5183;
    var8 = method_4476(var4, var5, 257, field_5207, field_5208, field_5201);
    if (field_5201 == 0) {
        var8!.status = 1;
    }
    if (var8!.status != 0) {
        if (var8!.status == 1) {
        }
        return -1;
    }
    field_5199 = var8!.root as {
        // 831 obf: bootstrap.list
        list: { b: number; n: number }[];
    } | null;
    field_5201 = var8!.m;
    for (var1 = 0; var1 < var6; var1++) {
        var4[var1] = var4[var1 + var5];
    }
    field_5202 = field_5184;
    var8 = method_4476(var4, var6, 0, field_5209, field_5210, field_5202);
    field_5200 = var8!.root as {
        // 831 obf: bootstrap.list
        list: unknown[];
    };
    field_5202 = var8!.m;
    if (field_5202 == 0 && var5 > 257) {
        return -1;
    }
    if (var8!.status == 1) {
    }
    if (var8!.status != 0) {
        return -1;
    }
    return method_4481(arg0, arg1, arg2);
};

// 831 obf: bootstrap.wo.Q
method_4473 = (): void => {
    if (field_5187 === null) {
        field_5187 = new Uint8Array(new ArrayBuffer(2 * field_5179));
    }
    field_5188 = 0;
    field_5193 = 0;
    field_5194 = 0;
    field_5195 = -1;
    field_5196 = false;
    field_5197 = field_5198 = 0;
    field_5199 = null;
};

// 831 obf: bootstrap.wo.H
method_4474 = (arg0: number[], arg1: number, arg2: number): number => {
    let var2: number;
    let var1 = 0;
    while (var1 < arg2) {
        if (field_5196 && field_5195 == -1) {
            return var1;
        }
        if (field_5197 > 0) {
            if (field_5195 != field_5180) {
                while (field_5197 > 0 && var1 < arg2) {
                    field_5197--;
                    field_5198 &= field_5179 - 1;
                    field_5188 &= field_5179 - 1;
                    arg0[arg1 + var1++] = field_5187![field_5188++] = field_5187![field_5198++];
                }
            } else {
                while (field_5197 > 0 && var1 < arg2) {
                    field_5197--;
                    field_5188 &= field_5179 - 1;
                    method_4478(8);
                    arg0[arg1 + var1++] = field_5187![field_5188++] = method_4479(8);
                    method_4480(8);
                }
                if (field_5197 == 0) {
                    field_5195 = -1;
                }
            }
            if (var1 == arg2) {
                return var1;
            }
        }
        if (field_5195 == -1) {
            if (field_5196) {
                break;
            }
            method_4478(1);
            if (method_4479(1) != 0) {
                field_5196 = true;
            }
            method_4480(1);
            method_4478(2);
            field_5195 = method_4479(2);
            method_4480(2);
            field_5199 = null;
            field_5197 = 0;
        }
        const selector = field_5195;
        if (selector === 0) {
            var2 = method_4482(arg0, arg1 + var1, arg2 - var1);
        } else if (selector === 1) {
            if (field_5199 != null) {
                var2 = method_4481(arg0, arg1 + var1, arg2 - var1);
            } else {
                var2 = method_4483(arg0, arg1 + var1, arg2 - var1);
            }
        } else if (selector === 2) {
            if (field_5199 != null) {
                var2 = method_4481(arg0, arg1 + var1, arg2 - var1);
            } else {
                var2 = method_4484(arg0, arg1 + var1, arg2 - var1);
            }
        } else {
            var2 = -1;
        }
        if (var2 == -1) {
            if (field_5196) {
                return 0;
            }
            return -1;
        }
        var1 += var2;
    }
    return var1;
};
