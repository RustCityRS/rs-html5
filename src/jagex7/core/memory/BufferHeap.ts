// 780 obf: bootstrap.bvz.q
const field_4108 = false;
// 780 obf: bootstrap.bvz._ctm
const field_4109 = {
    // 780 obf: bootstrap.bvz._ctn
    field_10: Float32Array
};
// 780 obf: bootstrap.bvz._ctp
const field_4110 = {
    // 780 obf: bootstrap.bvz._ctn
    field_10: Int32Array
};
// 780 obf: bootstrap.bvz._ctq
const field_4111 = {
    // 780 obf: bootstrap.bvz._ctn
    field_10: Uint32Array
};

// Candidate method: _bi = init

// 780 obf: bootstrap.bvz.d
// 780 obf: bootstrap.bvz
export class BufferHeap {
    private constructor() {}

    // 780 obf: bootstrap.bvz._ctm
    static readonly field_9: { field_10: unknown } = field_4109;

    // 780 obf: bootstrap.bvz._ctp
    static readonly field_11: { field_10: unknown } = field_4110;

    // 780 obf: bootstrap.bvz._ctq
    static readonly field_12: { field_10: unknown } = field_4111;

    // 780 obf: bootstrap.bvz._cts
    static field_13: number = -3.4 * Math.pow(10, 38);

    // 780 obf: bootstrap.bvz._ctt
    static field_14: number = 3.4 * Math.pow(10, 38);

    // 780 obf: bootstrap.bvz._ctv
    static readonly field_15: number = 0x7fffffff;

    // 780 obf: bootstrap.bvz._ctw
    static readonly field_16: number = -0x80000000;

    // 780 obf: bootstrap.bvz._cty
    static readonly field_17: number = 0xffffffff;

    // 780 obf: bootstrap.bvz._ctz
    static readonly field_18: number = 0;

    // 780 obf: bootstrap.bvz._cub
    static readonly field_19: number = 1;

    // 780 obf: bootstrap.bvz.BOOLEAN_FALSE
    static BOOLEAN_FALSE: unknown;

    // 780 obf: bootstrap.bvz._cud
    static field_20: ArrayBuffer | undefined;

    // 780 obf: bootstrap.bvz._cue
    static field_21: Float32Array | undefined;

    // 780 obf: bootstrap.bvz._cuf
    static field_22: Int32Array | undefined;

    // 780 obf: bootstrap.bvz._cuh
    static field_23: Uint32Array | undefined;

    // 780 obf: bootstrap.bvz._bi
    static method_7: (arg0: number) => void;

    // 780 obf: bootstrap.bvz._cul
    static method_8: (arg0: number) => { field_8: number };

    // 780 obf: bootstrap.bvz._cux
    static method_9: (arg0: {
        // 780 obf: bootstrap._cus
        field_6: boolean;
    }) => void;

    // 780 obf: bootstrap.bvz._cuy
    static method_10: (
        arg0: { field_8: number; field_24: number; type: unknown; field_20: Float32Array | Int32Array | Uint32Array | undefined }[],
        arg1?: {
            // 780 obf: bootstrap._cvk
            field_7: number;
        }
    ) => number;

    // 780 obf: bootstrap.bvz._cva
    static method_11: (
        arg0: { field_24: number; field_20: unknown[]; field_8: number; field_25: unknown }[],
        arg1: {
            // 780 obf: bootstrap._cup
            field_8: number;
        }
    ) => void;

    // 780 obf: bootstrap.bvz._cvd
    static method_12: (
        arg0: {
            field_26: number;
            field_27: number;
            field_28: number;
            type: unknown;
            field_20: Float32Array | Int32Array | Uint32Array | undefined;
        }[]
    ) => void;

    // 780 obf: bootstrap.bvz._cvl
    static method_13: (arg0: number, arg1: { field_24: number; field_8: number }[]) => { field_8: number };

    // 780 obf: bootstrap.bvz._cvo
    static method_14: (
        arg0: { field_24: number; field_20: unknown[]; field_8: number; field_25: unknown }[],
        arg1: {
            // 780 obf: bootstrap._cup
            field_8: number;
        }
    ) => void;
}

BufferHeap.BOOLEAN_FALSE;
// 780 obf: bootstrap.bvz.a
const field_4112 = 16777216;
// 780 obf: bootstrap.bvz.m
const field_4113 = new Uint32Array([32, 64, 128, 256, 1024, 4096, 16384, 65536, 1048576, field_4112]);
// 780 obf: bootstrap.bvz.c
const field_4114 = 524288;
// 780 obf: bootstrap.bvz.p
let field_4115: number;
// 780 obf: bootstrap.bvz._cud
let field_4116: ArrayBuffer | undefined = (BufferHeap.field_20 = undefined);
// 780 obf: bootstrap.bvz.o
let field_4117 = 0;
// 780 obf: bootstrap.bvz._cue
let field_4118: Float32Array | undefined = (BufferHeap.field_21 = undefined);
// 780 obf: bootstrap.bvz._cuf
let field_4119: Int32Array | undefined = (BufferHeap.field_22 = undefined);
// 780 obf: bootstrap.bvz._cuh
let field_4120: Uint32Array | undefined = (BufferHeap.field_23 = undefined);
// 780 obf: bootstrap.bvz.f
const field_4121 = new Array<{ field_29: number; field_30: { field_31: number; field_8: number; field_6: boolean }[]; field_32: number }>(
    field_4113.length
);

// 780 obf: bootstrap.bvz._bi
BufferHeap.method_7 = (arg0: number): void => {
    field_4115 = arg0;
    field_4116 = BufferHeap.field_20 = new ArrayBuffer(field_4115);
    field_4118 = BufferHeap.field_21 = new Float32Array(field_4116);
    field_4119 = BufferHeap.field_22 = new Int32Array(field_4116);
    field_4120 = BufferHeap.field_23 = new Uint32Array(field_4116);
    for (let var1 = 0; var1 < field_4113.length; var1++) {
        let var2 = field_4114 / field_4113[var1];
        if (var2 < 1) {
            var2 = 1;
        }
        field_4121[var1] = {
            field_29: field_4113[var1],
            field_30: new Array<{ field_31: number; field_8: number; field_6: boolean }>(var2),
            field_32: 0
        };
    }
    const var3 = new Float32Array(2);
    var3[0] = BufferHeap.field_13;
    var3[1] = BufferHeap.field_14;
    BufferHeap.field_13 = var3[0];
    BufferHeap.field_14 = var3[1];
};

// 780 obf: bootstrap.bvz._cul
BufferHeap.method_8 = (arg0: number) => {
    if (arg0 > field_4112) {
        throw new Error('691 ' + arg0);
    }
    if (arg0 + field_4117 > field_4115) {
        throw new Error('692 ');
    }
    let var1 = 0;
    let var2 = field_4113[var1];
    while (var2 < arg0) {
        var2 = field_4113[++var1];
    }
    const var3 = field_4121[var1];
    if (var3.field_32 === var3.field_30.length) {
        let var4 = field_4114 / var2;
        if (var4 < 1) {
            var4 = 1;
        }
        var3.field_30 = (
            var3.field_30.concat as ((arg0: unknown[]) => { field_31: number; field_8: number; field_6: boolean }[]) &
                typeof var3.field_30.concat
        )(new Array<unknown>(var4));
    }
    const var5 = (var3.field_30[var3.field_32++] = {
        field_31: var2,
        field_8: field_4117 / 4,
        field_6: true
    });
    field_4117 += var2;
    return var5;
};
// 780 obf: bootstrap.bvz.b
const method_3867 = BufferHeap.method_8;

// 780 obf: bootstrap.bvz._cux
BufferHeap.method_9 = (arg0: {
    // 780 obf: bootstrap._cus
    field_6: boolean;
}): void => {
    arg0.field_6 = false;
};

// 780 obf: bootstrap.bvz._cuy
BufferHeap.method_10 = (
    arg0: { field_8: number; field_24: number; type: unknown; field_20: Float32Array | Int32Array | Uint32Array | undefined }[],
    arg1?: {
        // 780 obf: bootstrap._cvk
        field_7: number;
    }
): number => {
    let var1 = 0;
    if (arg1 !== undefined) {
        var1 += 4;
        var1 += arg1.field_7 * 8;
    }
    let var2 = var1;
    for (const var3 in arg0) {
        const var4 = arg0[var3];
        var4.field_8 = var2 / 4;
        if (var4.field_24 === undefined) {
            var2 += 4;
        } else {
            var2 += var4.field_24 * 4;
        }
        if (var4.type === field_4109) {
            var4.field_20 = field_4118;
        } else if (var4.type === field_4110) {
            var4.field_20 = field_4119;
        } else if (var4.type === field_4111) {
            var4.field_20 = field_4120;
        }
    }
    return var2;
};

// 780 obf: bootstrap.bvz._cva
BufferHeap.method_11 = (
    arg0: { field_24: number; field_20: unknown[]; field_8: number; field_25: unknown }[],
    arg1: {
        // 780 obf: bootstrap._cup
        field_8: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_24 === undefined) {
            var2.field_20[arg1.field_8 + var2.field_8] = var2.field_25;
        } else {
            for (let var3 = 0; var3 < var2.field_24; var3++) {
                var2.field_20[arg1.field_8 + var2.field_8 + var3] = var2.field_25;
            }
        }
    }
};

// 780 obf: bootstrap.bvz._cvd
BufferHeap.method_12 = (
    arg0: {
        field_26: number;
        field_27: number;
        field_28: number;
        type: unknown;
        field_20: Float32Array | Int32Array | Uint32Array | undefined;
    }[]
): void => {
    let var1 = 0;
    for (const var2 in arg0) {
        const var3 = arg0[var2];
        var3.field_26 = var1++;
        var3.field_27 = 1 + 2 * var3.field_26;
        var3.field_28 = 1 + 2 * var3.field_26 + 1;
        if (var3.type === field_4109) {
            var3.field_20 = field_4118;
        } else if (var3.type === field_4110) {
            var3.field_20 = field_4119;
        } else if (var3.type === field_4111) {
            var3.field_20 = field_4120;
        }
    }
    (arg0 as typeof arg0 & { field_7: number }).field_7 = var1;
};

// 780 obf: bootstrap.bvz._cvl
BufferHeap.method_13 = (arg0: number, arg1: { field_24: number; field_8: number }[]) => {
    let var1: string;

    let var2 = arg0;
    for (var1 in arg1) {
        const var3: {
            // 780 obf: bootstrap._cvn
            field_24: number;
            // 780 obf: bootstrap._cup
            field_8: number;
        } = arg1[var1];
        if (var3.field_24 !== undefined) {
            var3.field_8 = var2 / 4;
            var2 += var3.field_24 * 4;
        }
    }
    const var4 = method_3867(var2);
    field_4120![var4.field_8] = (arg1 as typeof arg1 & { field_7: number }).field_7;
    let var5 = 0;
    for (var1 in arg1) {
        const var6: {
            // 780 obf: bootstrap._cvn
            field_24: number;
            // 780 obf: bootstrap._cup
            field_8: number;
        } = arg1[var1];
        if (var6.field_24 !== undefined) {
            field_4120![var4.field_8 + 1 + var5 * 2] = var6.field_8;
            field_4120![var4.field_8 + 1 + var5 * 2 + 1] = var6.field_24;
            var5++;
        }
    }
    return var4;
};

// 780 obf: bootstrap.bvz._cvo
BufferHeap.method_14 = (
    arg0: { field_24: number; field_20: unknown[]; field_8: number; field_25: unknown }[],
    arg1: {
        // 780 obf: bootstrap._cup
        field_8: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_24 !== undefined) {
            for (let var3 = 0; var3 < var2.field_24; var3++) {
                var2.field_20[arg1.field_8 + var2.field_8 + var3] = var2.field_25;
            }
        }
    }
};
