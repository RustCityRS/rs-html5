// 780 obf: i.lv.P
let method_7270: () => void;
// 780 obf: i.lv.H
let method_7271: (arg0: number[], arg1: number, arg2: number) => number;

// 780 obf: i.lv.q
const field_9634 = 32768;
// 780 obf: i.lv.A
const field_9635 = 0;
// 780 obf: i.lv.I
const field_9636 = 1;
// 780 obf: i.lv.j
const field_9637 = 2;
// 780 obf: i.lv.V
const field_9638 = 9;
// 780 obf: i.lv.i
const field_9639 = 6;
// 780 obf: i.lv.x
const field_9640 = 32768;
// 780 obf: i.lv.a
const field_9641 = 64;
// 780 obf: i.lv.F
let field_9642: Uint8Array | null = null;
// 780 obf: i.lv.m
let field_9643: number;
// 780 obf: i.lv.T
let field_9644: unknown = null;
// 780 obf: i.lv.b
let field_9645: unknown;
// 780 obf: i.lv.M
let field_9646: number;
let field_9647: number;
// 780 obf: i.lv.v
let field_9648: number;
// 780 obf: i.lv.u
let field_9649: number;
// 780 obf: i.lv.X
let field_9650: number;
// 780 obf: i.lv.O
let field_9651: boolean;
// 780 obf: i.lv.W
let field_9652: number;
// 780 obf: i.lv.B
let field_9653: number;
// 780 obf: i.lv.o
let field_9654: {
    // 780 obf: i.list
    list: { b: number; n: number }[];
} | null;
let field_9655: {
    // 780 obf: i.list
    list: unknown[];
};
// 780 obf: i.lv.g
let field_9656: number;
let field_9657: number;
// 780 obf: i.lv.E
let field_9658: Uint8Array | null;
// 780 obf: i.lv.G
let field_9659: number;
// 780 obf: i.lv.t
let field_9660: number;
// 780 obf: i.lv.R
const field_9661 = new Array<number>(0, 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047, 4095, 8191, 16383, 32767, 65535);
// 780 obf: i.lv.c
const field_9662 = new Array<number>(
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
// 780 obf: i.lv.L
const field_9663 = new Array<number>(0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 99, 99);
// 780 obf: i.lv.J
const field_9664 = new Array<number>(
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
// 780 obf: i.lv.C
const field_9665 = new Array<number>(0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13);
// 780 obf: i.lv.s
const field_9666 = new Array<number>(16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15);
// 780 obf: i.lv.N
// 780 obf: i.lv
export class Inflater {
    private constructor() {}

    // 780 obf: i.lv.S
    // 780 obf: i.lv._cyl
    static inflate(arg0: ArrayBuffer, arg1: ArrayBuffer, arg2: number): void {
        method_7270();
        field_9658 = new Uint8Array(arg1);
        field_9659 = arg2;
        if (field_9658[arg2] != 31 || field_9658[arg2 + 1] != 139) {
            throw new Error('804 ');
        }
        field_9659 += 10;
        field_9660 = arg1.byteLength - 4;
        const var1 = new Array<number>(1024);
        const var2 = new Uint8Array(arg0);
        let var3 = method_7271(var1, 0, var1.length);
        let var4 = 0;
        let var5 = 0;
        while (var3 > 0) {
            for (var4 = 0; var4 < var3; var4++) {
                var2[var5++] = var1[var4];
            }
            var3 = method_7271(var1, 0, var1.length);
        }
        field_9658 = null;
    }
}

// 780 obf: i.lv.n
const method_7273 = (arg0: number[], arg1: number, arg2: number, arg3: number[] | null, arg4: number[] | null, arg5: number) => {
    const var1 = {
        field_9499: 16,
        field_9500: 288,
        status: 0,
        root: null,
        m: 0
    };

    const var2 = new Array<number>(var1.field_9499 + 1);

    let var3: number;

    let var4: number;
    let var5: number;

    const var6 = new Array<number>(var1.field_9499 + 1);

    const var7 = {
        e: 0,
        b: 0,
        n: 0,
        t: null
    };
    const var8 = new Array<
        { e: number; b: number; n: number; t: { e: number; b: number; n: number; t: unknown[] | null }[] | null }[] | null
    >(var1.field_9499);
    const var9 = new Array<number>(var1.field_9500);

    const var10 = new Array<number>(var1.field_9499 + 1);

    let var11: number;

    let var12: {
        // 780 obf: i.next
        next: { next: null; list: null } | null;
        // 780 obf: i.list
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
    const var13 = arg1 > 256 ? arg0[256] : var1.field_9499;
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
    for (var5 = 1; var5 <= var1.field_9499; var5++) {
        if (var2[var5] != 0) {
            break;
        }
    }
    let var16 = var5;
    if (arg5 < var5) {
        arg5 = var5;
    }
    for (var4 = var1.field_9499; var4 != 0; var4--) {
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

// 780 obf: i.lv.e
const method_7274 = (): number => {
    if (field_9660 == field_9659) {
        return -1;
    }
    return field_9658![field_9659++] & 255;
};

// 780 obf: i.lv.U
const method_7275 = (arg0: number): void => {
    while (field_9649 < arg0) {
        field_9648 |= method_7274() << field_9649;
        field_9649 += 8;
    }
};

// 780 obf: i.lv.y
const method_7276 = (arg0: number): number => field_9648 & field_9661[arg0];

// 780 obf: i.lv.d
const method_7277 = (arg0: number): void => {
    field_9648 >>= arg0;
    field_9649 -= arg0;
};

// 780 obf: i.lv.h
const method_7278 = (arg0: number[], arg1: number, arg2: number): number => {
    if (arg2 == 0) {
        return 0;
    }
    let var1 = 0;
    for (;;) {
        method_7275(field_9656);
        let var2 = field_9654!.list[method_7276(field_9656)] as {
            // 780 obf: i.e
            e: number;
            // 780 obf: i.b
            b: number;
            // 780 obf: i.t
            t: unknown[];
            // 780 obf: i.n
            n: number;
        };
        let var3 = var2.e;
        while (var3 > 16) {
            if (var3 == 99) {
                return -1;
            }
            method_7277(var2.b);
            var3 -= 16;
            method_7275(var3);
            var2 = var2.t[method_7276(var3)] as {
                // 780 obf: i.e
                e: number;
                // 780 obf: i.b
                b: number;
                // 780 obf: i.t
                t: unknown[];
                // 780 obf: i.n
                n: number;
            };
            var3 = var2.e;
        }
        method_7277(var2.b);
        if (var3 == 16) {
            field_9643 &= field_9634 - 1;
            arg0[arg1 + var1++] = field_9642![field_9643++] = var2.n;
            if (var1 == arg2) {
                return arg2;
            }
            continue;
        }
        if (var3 == 15) {
            break;
        }
        method_7275(var3);
        field_9652 = var2.n + method_7276(var3);
        method_7277(var3);
        method_7275(field_9657);
        var2 = field_9655.list[method_7276(field_9657)] as {
            // 780 obf: i.e
            e: number;
            // 780 obf: i.b
            b: number;
            // 780 obf: i.t
            t: unknown[];
            // 780 obf: i.n
            n: number;
        };
        var3 = var2.e;
        while (var3 > 16) {
            if (var3 == 99) {
                return -1;
            }
            method_7277(var2.b);
            var3 -= 16;
            method_7275(var3);
            var2 = var2.t[method_7276(var3)] as {
                // 780 obf: i.e
                e: number;
                // 780 obf: i.b
                b: number;
                // 780 obf: i.t
                t: unknown[];
                // 780 obf: i.n
                n: number;
            };
            var3 = var2.e;
        }
        method_7277(var2.b);
        method_7275(var3);
        field_9653 = field_9643 - var2.n - method_7276(var3);
        method_7277(var3);
        while (field_9652 > 0 && var1 < arg2) {
            field_9652--;
            field_9653 &= field_9634 - 1;
            field_9643 &= field_9634 - 1;
            arg0[arg1 + var1++] = field_9642![field_9643++] = field_9642![field_9653++];
        }
        if (var1 == arg2) {
            return arg2;
        }
    }
    field_9650 = -1;
    return var1;
};

// 780 obf: i.lv.z
const method_7279 = (arg0: number[], arg1: number, arg2: number): number => {
    let var1 = field_9649 & 7;
    method_7277(var1);
    method_7275(16);
    var1 = method_7276(16);
    method_7277(16);
    method_7275(16);
    if (var1 != (~field_9648 & 65535)) {
        return -1;
    }
    method_7277(16);
    field_9652 = var1;
    var1 = 0;
    while (field_9652 > 0 && var1 < arg2) {
        field_9652--;
        field_9643 &= field_9634 - 1;
        method_7275(8);
        arg0[arg1 + var1++] = field_9642![field_9643++] = method_7276(8);
        method_7277(8);
    }
    if (field_9652 == 0) {
        field_9650 = -1;
    }
    return var1;
};

// 780 obf: i.lv.K
const method_7280 = (arg0: number[], arg1: number, arg2: number): number => {
    if (field_9644 == null) {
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
        field_9646 = 7;
        let var3:
            | {
                  // 780 obf: i.status
                  status: number;
                  // 780 obf: i.root
                  root: unknown;
                  // 780 obf: i.m
                  m: number;
              }
            | undefined = method_7273(var2, 288, 257, field_9662, field_9663, field_9646);
        if (var3!.status != 0) {
            return -1;
        }
        field_9644 = var3!.root;
        field_9646 = var3!.m;
        for (var1 = 0; var1 < 30; var1++) {
            var2[var1] = 5;
        }
        field_9647 = 5;
        var3 = method_7273(var2, 30, 0, field_9664, field_9665, field_9647);
        if (var3!.status > 1) {
            field_9644 = null;
            return -1;
        }
        field_9645 = var3!.root;
        field_9647 = var3!.m;
    }
    field_9654 = field_9644 as {
        // 780 obf: i.list
        list: { b: number; n: number }[];
    } | null;
    field_9655 = field_9645 as {
        // 780 obf: i.list
        list: unknown[];
    };
    field_9656 = field_9646;
    field_9657 = field_9647;
    return method_7278(arg0, arg1, arg2);
};

// 780 obf: i.lv.D
const method_7281 = (arg0: number[], arg1: number, arg2: number): number => {
    let var1: number;
    let var2: number;
    let var3: number;

    const var4 = new Array<number>(316);

    for (var1 = 0; var1 < var4.length; var1++) {
        var4[var1] = 0;
    }
    method_7275(5);
    const var5 = 257 + method_7276(5);
    method_7277(5);
    method_7275(5);
    const var6 = 1 + method_7276(5);
    method_7277(5);
    method_7275(4);
    const var7 = 4 + method_7276(4);
    method_7277(4);
    if (var5 > 286 || var6 > 30) {
        return -1;
    }
    for (var2 = 0; var2 < var7; var2++) {
        method_7275(3);
        var4[field_9666[var2]] = method_7276(3);
        method_7277(3);
    }
    for (; var2 < 19; var2++) {
        var4[field_9666[var2]] = 0;
    }
    field_9656 = 7;
    let var8:
        | {
              // 780 obf: i.status
              status: number;
              // 780 obf: i.root
              root: unknown;
              // 780 obf: i.m
              m: number;
          }
        | undefined = method_7273(var4, 19, 19, null, null, field_9656);
    if (var8!.status != 0) {
        return -1;
    }
    field_9654 = var8!.root as {
        // 780 obf: i.list
        list: { b: number; n: number }[];
    } | null;
    field_9656 = var8!.m;
    const var9 = var5 + var6;
    var1 = var3 = 0;
    while (var1 < var9) {
        method_7275(field_9656);
        const var10: {
            // 780 obf: i.b
            b: number;
            // 780 obf: i.n
            n: number;
        } = field_9654!.list[method_7276(field_9656)];
        var2 = var10.b;
        method_7277(var2);
        var2 = var10.n;
        if (var2 < 16) {
            var4[var1++] = var3 = var2;
        } else if (var2 == 16) {
            method_7275(2);
            var2 = 3 + method_7276(2);
            method_7277(2);
            if (var1 + var2 > var9) {
                return -1;
            }
            while (var2-- > 0) {
                var4[var1++] = var3;
            }
        } else if (var2 == 17) {
            method_7275(3);
            var2 = 3 + method_7276(3);
            method_7277(3);
            if (var1 + var2 > var9) {
                return -1;
            }
            while (var2-- > 0) {
                var4[var1++] = 0;
            }
            var3 = 0;
        } else {
            method_7275(7);
            var2 = 11 + method_7276(7);
            method_7277(7);
            if (var1 + var2 > var9) {
                return -1;
            }
            while (var2-- > 0) {
                var4[var1++] = 0;
            }
            var3 = 0;
        }
    }
    field_9656 = field_9638;
    var8 = method_7273(var4, var5, 257, field_9662, field_9663, field_9656);
    if (field_9656 == 0) {
        var8!.status = 1;
    }
    if (var8!.status != 0) {
        if (var8!.status == 1) {
        }
        return -1;
    }
    field_9654 = var8!.root as {
        // 780 obf: i.list
        list: { b: number; n: number }[];
    } | null;
    field_9656 = var8!.m;
    for (var1 = 0; var1 < var6; var1++) {
        var4[var1] = var4[var1 + var5];
    }
    field_9657 = field_9639;
    var8 = method_7273(var4, var6, 0, field_9664, field_9665, field_9657);
    field_9655 = var8!.root as {
        // 780 obf: i.list
        list: unknown[];
    };
    field_9657 = var8!.m;
    if (field_9657 == 0 && var5 > 257) {
        return -1;
    }
    if (var8!.status == 1) {
    }
    if (var8!.status != 0) {
        return -1;
    }
    return method_7278(arg0, arg1, arg2);
};

// 780 obf: i.lv.P
method_7270 = (): void => {
    if (field_9642 === null) {
        field_9642 = new Uint8Array(new ArrayBuffer(2 * field_9634));
    }
    field_9643 = 0;
    field_9648 = 0;
    field_9649 = 0;
    field_9650 = -1;
    field_9651 = false;
    field_9652 = field_9653 = 0;
    field_9654 = null;
};

// 780 obf: i.lv.H
method_7271 = (arg0: number[], arg1: number, arg2: number): number => {
    let var2: number;
    let var1 = 0;
    while (var1 < arg2) {
        if (field_9651 && field_9650 == -1) {
            return var1;
        }
        if (field_9652 > 0) {
            if (field_9650 != field_9635) {
                while (field_9652 > 0 && var1 < arg2) {
                    field_9652--;
                    field_9653 &= field_9634 - 1;
                    field_9643 &= field_9634 - 1;
                    arg0[arg1 + var1++] = field_9642![field_9643++] = field_9642![field_9653++];
                }
            } else {
                while (field_9652 > 0 && var1 < arg2) {
                    field_9652--;
                    field_9643 &= field_9634 - 1;
                    method_7275(8);
                    arg0[arg1 + var1++] = field_9642![field_9643++] = method_7276(8);
                    method_7277(8);
                }
                if (field_9652 == 0) {
                    field_9650 = -1;
                }
            }
            if (var1 == arg2) {
                return var1;
            }
        }
        if (field_9650 == -1) {
            if (field_9651) {
                break;
            }
            method_7275(1);
            if (method_7276(1) != 0) {
                field_9651 = true;
            }
            method_7277(1);
            method_7275(2);
            field_9650 = method_7276(2);
            method_7277(2);
            field_9654 = null;
            field_9652 = 0;
        }
        const selector = field_9650;
        if (selector === 0) {
            var2 = method_7279(arg0, arg1 + var1, arg2 - var1);
        } else if (selector === 1) {
            if (field_9654 != null) {
                var2 = method_7278(arg0, arg1 + var1, arg2 - var1);
            } else {
                var2 = method_7280(arg0, arg1 + var1, arg2 - var1);
            }
        } else if (selector === 2) {
            if (field_9654 != null) {
                var2 = method_7278(arg0, arg1 + var1, arg2 - var1);
            } else {
                var2 = method_7281(arg0, arg1 + var1, arg2 - var1);
            }
        } else {
            var2 = -1;
        }
        if (var2 == -1) {
            if (field_9651) {
                return 0;
            }
            return -1;
        }
        var1 += var2;
    }
    return var1;
};
