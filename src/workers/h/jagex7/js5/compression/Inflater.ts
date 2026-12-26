// 783 obf: h.lv.P
let method_7297: () => void;
// 783 obf: h.lv.H
let method_7298: (arg0: number[], arg1: number, arg2: number) => number;

// 783 obf: h.lv.q
const field_9661 = 32768;
// 783 obf: h.lv.A
const field_9662 = 0;
// 783 obf: h.lv.I
const field_9663 = 1;
// 783 obf: h.lv.j
const field_9664 = 2;
// 783 obf: h.lv.V
const field_9665 = 9;
// 783 obf: h.lv.i
const field_9666 = 6;
// 783 obf: h.lv.x
const field_9667 = 32768;
// 783 obf: h.lv.a
const field_9668 = 64;
// 783 obf: h.lv.F
let field_9669: Uint8Array | null = null;
// 783 obf: h.lv.m
let field_9670: number;
// 783 obf: h.lv.T
let field_9671: unknown = null;
// 783 obf: h.lv.b
let field_9672: unknown;
// 783 obf: h.lv.M
let field_9673: number;
let field_9674: number;
// 783 obf: h.lv.v
let field_9675: number;
// 783 obf: h.lv.u
let field_9676: number;
// 783 obf: h.lv.X
let field_9677: number;
// 783 obf: h.lv.O
let field_9678: boolean;
// 783 obf: h.lv.W
let field_9679: number;
// 783 obf: h.lv.B
let field_9680: number;
// 783 obf: h.lv.o
let field_9681: {
    // 783 obf: h.list
    list: { b: number; n: number }[];
} | null;
let field_9682: {
    // 783 obf: h.list
    list: unknown[];
};
// 783 obf: h.lv.g
let field_9683: number;
let field_9684: number;
// 783 obf: h.lv.E
let field_9685: Uint8Array | null;
// 783 obf: h.lv.G
let field_9686: number;
// 783 obf: h.lv.t
let field_9687: number;
// 783 obf: h.lv.R
const field_9688 = new Array<number>(0, 1, 3, 7, 15, 31, 63, 127, 255, 511, 1023, 2047, 4095, 8191, 16383, 32767, 65535);
// 783 obf: h.lv.c
const field_9689 = new Array<number>(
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
// 783 obf: h.lv.L
const field_9690 = new Array<number>(0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 99, 99);
// 783 obf: h.lv.J
const field_9691 = new Array<number>(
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
// 783 obf: h.lv.C
const field_9692 = new Array<number>(0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13);
// 783 obf: h.lv.s
const field_9693 = new Array<number>(16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15);
// 783 obf: h.lv.N
// 783 obf: h.lv
export class Inflater {
    private constructor() {}

    // 783 obf: h.lv.S
    // 783 obf: h.lv._cyl
    static inflate(arg0: ArrayBuffer, arg1: ArrayBuffer, arg2: number): void {
        method_7297();
        field_9685 = new Uint8Array(arg1);
        field_9686 = arg2;
        if (field_9685[arg2] != 31 || field_9685[arg2 + 1] != 139) {
            throw new Error('804 ');
        }
        field_9686 += 10;
        field_9687 = arg1.byteLength - 4;
        const var1 = new Array<number>(1024);
        const var2 = new Uint8Array(arg0);
        let var3 = method_7298(var1, 0, var1.length);
        let var4 = 0;
        let var5 = 0;
        while (var3 > 0) {
            for (var4 = 0; var4 < var3; var4++) {
                var2[var5++] = var1[var4];
            }
            var3 = method_7298(var1, 0, var1.length);
        }
        field_9685 = null;
    }
}

// 783 obf: h.lv.n
const method_7300 = (arg0: number[], arg1: number, arg2: number, arg3: number[] | null, arg4: number[] | null, arg5: number) => {
    const var1 = {
        field_9528: 16,
        field_9529: 288,
        status: 0,
        root: null,
        m: 0
    };

    const var2 = new Array<number>(var1.field_9528 + 1);

    let var3: number;

    let var4: number;
    let var5: number;

    const var6 = new Array<number>(var1.field_9528 + 1);

    const var7 = {
        e: 0,
        b: 0,
        n: 0,
        t: null
    };
    const var8 = new Array<
        { e: number; b: number; n: number; t: { e: number; b: number; n: number; t: unknown[] | null }[] | null }[] | null
    >(var1.field_9528);
    const var9 = new Array<number>(var1.field_9529);

    const var10 = new Array<number>(var1.field_9528 + 1);

    let var11: number;

    let var12: {
        // 783 obf: h.next
        next: { next: null; list: null } | null;
        // 783 obf: h.list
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
    const var13 = arg1 > 256 ? arg0[256] : var1.field_9528;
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
    for (var5 = 1; var5 <= var1.field_9528; var5++) {
        if (var2[var5] != 0) {
            break;
        }
    }
    let var16 = var5;
    if (arg5 < var5) {
        arg5 = var5;
    }
    for (var4 = var1.field_9528; var4 != 0; var4--) {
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

// 783 obf: h.lv.e
const method_7301 = (): number => {
    if (field_9687 == field_9686) {
        return -1;
    }
    return field_9685![field_9686++] & 255;
};

// 783 obf: h.lv.U
const method_7302 = (arg0: number): void => {
    while (field_9676 < arg0) {
        field_9675 |= method_7301() << field_9676;
        field_9676 += 8;
    }
};

// 783 obf: h.lv.y
const method_7303 = (arg0: number): number => field_9675 & field_9688[arg0];

// 783 obf: h.lv.d
const method_7304 = (arg0: number): void => {
    field_9675 >>= arg0;
    field_9676 -= arg0;
};

// 783 obf: h.lv.h
const method_7305 = (arg0: number[], arg1: number, arg2: number): number => {
    if (arg2 == 0) {
        return 0;
    }
    let var1 = 0;
    for (;;) {
        method_7302(field_9683);
        let var2 = field_9681!.list[method_7303(field_9683)] as {
            // 783 obf: h.e
            e: number;
            // 783 obf: h.b
            b: number;
            // 783 obf: h.t
            t: unknown[];
            // 783 obf: h.n
            n: number;
        };
        let var3 = var2.e;
        while (var3 > 16) {
            if (var3 == 99) {
                return -1;
            }
            method_7304(var2.b);
            var3 -= 16;
            method_7302(var3);
            var2 = var2.t[method_7303(var3)] as {
                // 783 obf: h.e
                e: number;
                // 783 obf: h.b
                b: number;
                // 783 obf: h.t
                t: unknown[];
                // 783 obf: h.n
                n: number;
            };
            var3 = var2.e;
        }
        method_7304(var2.b);
        if (var3 == 16) {
            field_9670 &= field_9661 - 1;
            arg0[arg1 + var1++] = field_9669![field_9670++] = var2.n;
            if (var1 == arg2) {
                return arg2;
            }
            continue;
        }
        if (var3 == 15) {
            break;
        }
        method_7302(var3);
        field_9679 = var2.n + method_7303(var3);
        method_7304(var3);
        method_7302(field_9684);
        var2 = field_9682.list[method_7303(field_9684)] as {
            // 783 obf: h.e
            e: number;
            // 783 obf: h.b
            b: number;
            // 783 obf: h.t
            t: unknown[];
            // 783 obf: h.n
            n: number;
        };
        var3 = var2.e;
        while (var3 > 16) {
            if (var3 == 99) {
                return -1;
            }
            method_7304(var2.b);
            var3 -= 16;
            method_7302(var3);
            var2 = var2.t[method_7303(var3)] as {
                // 783 obf: h.e
                e: number;
                // 783 obf: h.b
                b: number;
                // 783 obf: h.t
                t: unknown[];
                // 783 obf: h.n
                n: number;
            };
            var3 = var2.e;
        }
        method_7304(var2.b);
        method_7302(var3);
        field_9680 = field_9670 - var2.n - method_7303(var3);
        method_7304(var3);
        while (field_9679 > 0 && var1 < arg2) {
            field_9679--;
            field_9680 &= field_9661 - 1;
            field_9670 &= field_9661 - 1;
            arg0[arg1 + var1++] = field_9669![field_9670++] = field_9669![field_9680++];
        }
        if (var1 == arg2) {
            return arg2;
        }
    }
    field_9677 = -1;
    return var1;
};

// 783 obf: h.lv.z
const method_7306 = (arg0: number[], arg1: number, arg2: number): number => {
    let var1 = field_9676 & 7;
    method_7304(var1);
    method_7302(16);
    var1 = method_7303(16);
    method_7304(16);
    method_7302(16);
    if (var1 != (~field_9675 & 65535)) {
        return -1;
    }
    method_7304(16);
    field_9679 = var1;
    var1 = 0;
    while (field_9679 > 0 && var1 < arg2) {
        field_9679--;
        field_9670 &= field_9661 - 1;
        method_7302(8);
        arg0[arg1 + var1++] = field_9669![field_9670++] = method_7303(8);
        method_7304(8);
    }
    if (field_9679 == 0) {
        field_9677 = -1;
    }
    return var1;
};

// 783 obf: h.lv.K
const method_7307 = (arg0: number[], arg1: number, arg2: number): number => {
    if (field_9671 == null) {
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
        field_9673 = 7;
        let var3:
            | {
                  // 783 obf: h.status
                  status: number;
                  // 783 obf: h.root
                  root: unknown;
                  // 783 obf: h.m
                  m: number;
              }
            | undefined = method_7300(var2, 288, 257, field_9689, field_9690, field_9673);
        if (var3!.status != 0) {
            return -1;
        }
        field_9671 = var3!.root;
        field_9673 = var3!.m;
        for (var1 = 0; var1 < 30; var1++) {
            var2[var1] = 5;
        }
        field_9674 = 5;
        var3 = method_7300(var2, 30, 0, field_9691, field_9692, field_9674);
        if (var3!.status > 1) {
            field_9671 = null;
            return -1;
        }
        field_9672 = var3!.root;
        field_9674 = var3!.m;
    }
    field_9681 = field_9671 as {
        // 783 obf: h.list
        list: { b: number; n: number }[];
    } | null;
    field_9682 = field_9672 as {
        // 783 obf: h.list
        list: unknown[];
    };
    field_9683 = field_9673;
    field_9684 = field_9674;
    return method_7305(arg0, arg1, arg2);
};

// 783 obf: h.lv.D
const method_7308 = (arg0: number[], arg1: number, arg2: number): number => {
    let var1: number;
    let var2: number;
    let var3: number;

    const var4 = new Array<number>(316);

    for (var1 = 0; var1 < var4.length; var1++) {
        var4[var1] = 0;
    }
    method_7302(5);
    const var5 = 257 + method_7303(5);
    method_7304(5);
    method_7302(5);
    const var6 = 1 + method_7303(5);
    method_7304(5);
    method_7302(4);
    const var7 = 4 + method_7303(4);
    method_7304(4);
    if (var5 > 286 || var6 > 30) {
        return -1;
    }
    for (var2 = 0; var2 < var7; var2++) {
        method_7302(3);
        var4[field_9693[var2]] = method_7303(3);
        method_7304(3);
    }
    for (; var2 < 19; var2++) {
        var4[field_9693[var2]] = 0;
    }
    field_9683 = 7;
    let var8:
        | {
              // 783 obf: h.status
              status: number;
              // 783 obf: h.root
              root: unknown;
              // 783 obf: h.m
              m: number;
          }
        | undefined = method_7300(var4, 19, 19, null, null, field_9683);
    if (var8!.status != 0) {
        return -1;
    }
    field_9681 = var8!.root as {
        // 783 obf: h.list
        list: { b: number; n: number }[];
    } | null;
    field_9683 = var8!.m;
    const var9 = var5 + var6;
    var1 = var3 = 0;
    while (var1 < var9) {
        method_7302(field_9683);
        const var10: {
            // 783 obf: h.b
            b: number;
            // 783 obf: h.n
            n: number;
        } = field_9681!.list[method_7303(field_9683)];
        var2 = var10.b;
        method_7304(var2);
        var2 = var10.n;
        if (var2 < 16) {
            var4[var1++] = var3 = var2;
        } else if (var2 == 16) {
            method_7302(2);
            var2 = 3 + method_7303(2);
            method_7304(2);
            if (var1 + var2 > var9) {
                return -1;
            }
            while (var2-- > 0) {
                var4[var1++] = var3;
            }
        } else if (var2 == 17) {
            method_7302(3);
            var2 = 3 + method_7303(3);
            method_7304(3);
            if (var1 + var2 > var9) {
                return -1;
            }
            while (var2-- > 0) {
                var4[var1++] = 0;
            }
            var3 = 0;
        } else {
            method_7302(7);
            var2 = 11 + method_7303(7);
            method_7304(7);
            if (var1 + var2 > var9) {
                return -1;
            }
            while (var2-- > 0) {
                var4[var1++] = 0;
            }
            var3 = 0;
        }
    }
    field_9683 = field_9665;
    var8 = method_7300(var4, var5, 257, field_9689, field_9690, field_9683);
    if (field_9683 == 0) {
        var8!.status = 1;
    }
    if (var8!.status != 0) {
        if (var8!.status == 1) {
        }
        return -1;
    }
    field_9681 = var8!.root as {
        // 783 obf: h.list
        list: { b: number; n: number }[];
    } | null;
    field_9683 = var8!.m;
    for (var1 = 0; var1 < var6; var1++) {
        var4[var1] = var4[var1 + var5];
    }
    field_9684 = field_9666;
    var8 = method_7300(var4, var6, 0, field_9691, field_9692, field_9684);
    field_9682 = var8!.root as {
        // 783 obf: h.list
        list: unknown[];
    };
    field_9684 = var8!.m;
    if (field_9684 == 0 && var5 > 257) {
        return -1;
    }
    if (var8!.status == 1) {
    }
    if (var8!.status != 0) {
        return -1;
    }
    return method_7305(arg0, arg1, arg2);
};

// 783 obf: h.lv.P
method_7297 = (): void => {
    if (field_9669 === null) {
        field_9669 = new Uint8Array(new ArrayBuffer(2 * field_9661));
    }
    field_9670 = 0;
    field_9675 = 0;
    field_9676 = 0;
    field_9677 = -1;
    field_9678 = false;
    field_9679 = field_9680 = 0;
    field_9681 = null;
};

// 783 obf: h.lv.H
method_7298 = (arg0: number[], arg1: number, arg2: number): number => {
    let var2: number;
    let var1 = 0;
    while (var1 < arg2) {
        if (field_9678 && field_9677 == -1) {
            return var1;
        }
        if (field_9679 > 0) {
            if (field_9677 != field_9662) {
                while (field_9679 > 0 && var1 < arg2) {
                    field_9679--;
                    field_9680 &= field_9661 - 1;
                    field_9670 &= field_9661 - 1;
                    arg0[arg1 + var1++] = field_9669![field_9670++] = field_9669![field_9680++];
                }
            } else {
                while (field_9679 > 0 && var1 < arg2) {
                    field_9679--;
                    field_9670 &= field_9661 - 1;
                    method_7302(8);
                    arg0[arg1 + var1++] = field_9669![field_9670++] = method_7303(8);
                    method_7304(8);
                }
                if (field_9679 == 0) {
                    field_9677 = -1;
                }
            }
            if (var1 == arg2) {
                return var1;
            }
        }
        if (field_9677 == -1) {
            if (field_9678) {
                break;
            }
            method_7302(1);
            if (method_7303(1) != 0) {
                field_9678 = true;
            }
            method_7304(1);
            method_7302(2);
            field_9677 = method_7303(2);
            method_7304(2);
            field_9681 = null;
            field_9679 = 0;
        }
        const selector = field_9677;
        if (selector === 0) {
            var2 = method_7306(arg0, arg1 + var1, arg2 - var1);
        } else if (selector === 1) {
            if (field_9681 != null) {
                var2 = method_7305(arg0, arg1 + var1, arg2 - var1);
            } else {
                var2 = method_7307(arg0, arg1 + var1, arg2 - var1);
            }
        } else if (selector === 2) {
            if (field_9681 != null) {
                var2 = method_7305(arg0, arg1 + var1, arg2 - var1);
            } else {
                var2 = method_7308(arg0, arg1 + var1, arg2 - var1);
            }
        } else {
            var2 = -1;
        }
        if (var2 == -1) {
            if (field_9678) {
                return 0;
            }
            return -1;
        }
        var1 += var2;
    }
    return var1;
};
