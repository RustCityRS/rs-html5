// 858 obf: bootstrap.bqk.s
const field_2514 = false;
// 858 obf: bootstrap.bqk._cvq
const field_2515 = {
    // 858 obf: bootstrap.bqk._cvs
    field_9: Float32Array
};
// 858 obf: bootstrap.bqk._cvu
const field_2516 = {
    // 858 obf: bootstrap.bqk._cvs
    field_9: Int32Array
};
// 858 obf: bootstrap.bqk._cvv
const field_2517 = {
    // 858 obf: bootstrap.bqk._cvs
    field_9: Uint32Array
};

// Candidate method: _bf = init

// 858 obf: bootstrap.bqk.d
// 858 obf: bootstrap.bqk
export class BufferHeap {
    private constructor() {}

    // 858 obf: bootstrap.bqk._cvq
    static readonly field_8: { field_9: unknown } = field_2515;

    // 858 obf: bootstrap.bqk._cvu
    static readonly field_10: { field_9: unknown } = field_2516;

    // 858 obf: bootstrap.bqk._cvv
    static readonly field_11: { field_9: unknown } = field_2517;

    // 858 obf: bootstrap.bqk._cvx
    static FLOAT32_MIN: number = -3.4 * Math.pow(10, 38);

    // 858 obf: bootstrap.bqk._cvz
    static FLOAT32_MAX: number = 3.4 * Math.pow(10, 38);

    // 858 obf: bootstrap.bqk._cwa
    static readonly INT32_MAX: number = 0x7fffffff;

    // 858 obf: bootstrap.bqk._cwb
    static readonly INT32_MIN: number = -0x80000000;

    // 858 obf: bootstrap.bqk._cwd
    static readonly UINT32_MAX: number = 0xffffffff;

    // 858 obf: bootstrap.bqk._cwe
    static readonly UINT32_MIN: number = 0;

    // 858 obf: bootstrap.bqk._cwf
    static readonly BOOLEAN_TRUE: number = 1;

    // 858 obf: bootstrap.bqk.BOOLEAN_FALSE
    static BOOLEAN_FALSE: unknown;

    // 858 obf: bootstrap.bqk._cwg
    static field_12: ArrayBuffer | undefined;

    // 858 obf: bootstrap.bqk._cwh
    static field_13: Float32Array | undefined;

    // 858 obf: bootstrap.bqk._cwi
    static field_14: Int32Array | undefined;

    // 858 obf: bootstrap.bqk._cwk
    static field_15: Uint32Array | undefined;

    // 858 obf: bootstrap.bqk._bf
    static method_7: (arg0: number) => void;

    // 858 obf: bootstrap.bqk._cwr
    static method_8: (arg0: number) => { field_7: number };

    // 858 obf: bootstrap.bqk._cxc
    static destruct: (arg0: {
        // 858 obf: bootstrap._cww
        poolSize: boolean;
    }) => void;

    // 858 obf: bootstrap.bqk._cxe
    static method_9: (
        arg0: { field_7: number; field_16: number; type: unknown; field_12: Float32Array | Int32Array | Uint32Array | undefined }[],
        arg1?: {
            // 858 obf: bootstrap._cxq
            field_6: number;
        }
    ) => number;

    // 858 obf: bootstrap.bqk._cxg
    static method_10: (
        arg0: { field_16: number; field_12: unknown[]; field_7: number; field_17: unknown }[],
        arg1: {
            // 858 obf: bootstrap._cwv
            field_7: number;
        }
    ) => void;

    // 858 obf: bootstrap.bqk._cxk
    static method_11: (
        arg0: {
            field_18: number;
            field_19: number;
            field_20: number;
            type: unknown;
            field_12: Float32Array | Int32Array | Uint32Array | undefined;
        }[]
    ) => void;

    // 858 obf: bootstrap.bqk._cxr
    static method_12: (arg0: number, arg1: { field_16: number; field_7: number }[]) => { field_7: number };

    // 858 obf: bootstrap.bqk._cxt
    static method_13: (
        arg0: { field_16: number; field_12: unknown[]; field_7: number; field_17: unknown }[],
        arg1: {
            // 858 obf: bootstrap._cwv
            field_7: number;
        }
    ) => void;
}

BufferHeap.BOOLEAN_FALSE;
// 858 obf: bootstrap.bqk.a
const field_2518 = 16777216;
// 858 obf: bootstrap.bqk.i
const field_2519 = new Uint32Array([32, 64, 128, 256, 1024, 4096, 16384, 65536, 1048576, field_2518]);
// 858 obf: bootstrap.bqk.c
const field_2520 = 524288;
// 858 obf: bootstrap.bqk.q
let field_2521: number;
// 858 obf: bootstrap.bqk._cwg
let field_2522: ArrayBuffer | undefined = (BufferHeap.field_12 = undefined);
// 858 obf: bootstrap.bqk.k
let field_2523 = 0;
// 858 obf: bootstrap.bqk._cwh
let field_2524: Float32Array | undefined = (BufferHeap.field_13 = undefined);
// 858 obf: bootstrap.bqk._cwi
let field_2525: Int32Array | undefined = (BufferHeap.field_14 = undefined);
// 858 obf: bootstrap.bqk._cwk
let field_2526: Uint32Array | undefined = (BufferHeap.field_15 = undefined);
// 858 obf: bootstrap.bqk.e
const field_2527 = new Array<{ field_21: number; field_22: { field_23: number; field_7: number; poolSize: boolean }[]; field_24: number }>(
    field_2519.length
);

// 858 obf: bootstrap.bqk._bf
BufferHeap.method_7 = (arg0: number): void => {
    field_2521 = arg0;
    field_2522 = BufferHeap.field_12 = new ArrayBuffer(field_2521);
    field_2524 = BufferHeap.field_13 = new Float32Array(field_2522);
    field_2525 = BufferHeap.field_14 = new Int32Array(field_2522);
    field_2526 = BufferHeap.field_15 = new Uint32Array(field_2522);
    for (let var1 = 0; var1 < field_2519.length; var1++) {
        let var2 = field_2520 / field_2519[var1];
        if (var2 < 1) {
            var2 = 1;
        }
        field_2527[var1] = {
            field_21: field_2519[var1],
            field_22: new Array<{ field_23: number; field_7: number; poolSize: boolean }>(var2),
            field_24: 0
        };
    }
    const var3 = new Float32Array(2);
    var3[0] = BufferHeap.FLOAT32_MIN;
    var3[1] = BufferHeap.FLOAT32_MAX;
    BufferHeap.FLOAT32_MIN = var3[0];
    BufferHeap.FLOAT32_MAX = var3[1];
};

// 858 obf: bootstrap.bqk._cwr
BufferHeap.method_8 = (arg0: number) => {
    if (arg0 > field_2518) {
        throw new Error('924 ' + arg0);
    }
    if (arg0 + field_2523 > field_2521) {
        throw new Error('925 ');
    }
    let var1 = 0;
    let var2 = field_2519[var1];
    while (var2 < arg0) {
        var2 = field_2519[++var1];
    }
    const var3 = field_2527[var1];
    if (var3.field_24 === var3.field_22.length) {
        let var4 = field_2520 / var2;
        if (var4 < 1) {
            var4 = 1;
        }
        var3.field_22 = (
            var3.field_22.concat as ((arg0: unknown[]) => { field_23: number; field_7: number; poolSize: boolean }[]) &
                typeof var3.field_22.concat
        )(new Array<unknown>(var4));
    }
    const var5 = (var3.field_22[var3.field_24++] = {
        field_23: var2,
        field_7: field_2523 / 4,
        poolSize: true
    });
    field_2523 += var2;
    return var5;
};
// 858 obf: bootstrap.bqk.b
const method_2842 = BufferHeap.method_8;

// 858 obf: bootstrap.bqk._cxc
BufferHeap.destruct = (arg0: {
    // 858 obf: bootstrap._cww
    poolSize: boolean;
}): void => {
    arg0.poolSize = false;
};

// 858 obf: bootstrap.bqk._cxe
BufferHeap.method_9 = (
    arg0: { field_7: number; field_16: number; type: unknown; field_12: Float32Array | Int32Array | Uint32Array | undefined }[],
    arg1?: {
        // 858 obf: bootstrap._cxq
        field_6: number;
    }
): number => {
    let var1 = 0;
    if (arg1 !== undefined) {
        var1 += 4;
        var1 += arg1.field_6 * 8;
    }
    let var2 = var1;
    for (const var3 in arg0) {
        const var4 = arg0[var3];
        var4.field_7 = var2 / 4;
        if (var4.field_16 === undefined) {
            var2 += 4;
        } else {
            var2 += var4.field_16 * 4;
        }
        if (var4.type === field_2515) {
            var4.field_12 = field_2524;
        } else if (var4.type === field_2516) {
            var4.field_12 = field_2525;
        } else if (var4.type === field_2517) {
            var4.field_12 = field_2526;
        }
    }
    return var2;
};

// 858 obf: bootstrap.bqk._cxg
BufferHeap.method_10 = (
    arg0: { field_16: number; field_12: unknown[]; field_7: number; field_17: unknown }[],
    arg1: {
        // 858 obf: bootstrap._cwv
        field_7: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_16 === undefined) {
            var2.field_12[arg1.field_7 + var2.field_7] = var2.field_17;
        } else {
            for (let var3 = 0; var3 < var2.field_16; var3++) {
                var2.field_12[arg1.field_7 + var2.field_7 + var3] = var2.field_17;
            }
        }
    }
};

// 858 obf: bootstrap.bqk._cxk
BufferHeap.method_11 = (
    arg0: {
        field_18: number;
        field_19: number;
        field_20: number;
        type: unknown;
        field_12: Float32Array | Int32Array | Uint32Array | undefined;
    }[]
): void => {
    let var1 = 0;
    for (const var2 in arg0) {
        const var3 = arg0[var2];
        var3.field_18 = var1++;
        var3.field_19 = 1 + 2 * var3.field_18;
        var3.field_20 = 1 + 2 * var3.field_18 + 1;
        if (var3.type === field_2515) {
            var3.field_12 = field_2524;
        } else if (var3.type === field_2516) {
            var3.field_12 = field_2525;
        } else if (var3.type === field_2517) {
            var3.field_12 = field_2526;
        }
    }
    (arg0 as typeof arg0 & { field_6: number }).field_6 = var1;
};

// 858 obf: bootstrap.bqk._cxr
BufferHeap.method_12 = (arg0: number, arg1: { field_16: number; field_7: number }[]) => {
    let var1: string;

    let var2 = arg0;
    for (var1 in arg1) {
        const var3: {
            // 858 obf: bootstrap._cxs
            field_16: number;
            // 858 obf: bootstrap._cwv
            field_7: number;
        } = arg1[var1];
        if (var3.field_16 !== undefined) {
            var3.field_7 = var2 / 4;
            var2 += var3.field_16 * 4;
        }
    }
    const var4 = method_2842(var2);
    field_2526![var4.field_7] = (arg1 as typeof arg1 & { field_6: number }).field_6;
    let var5 = 0;
    for (var1 in arg1) {
        const var6: {
            // 858 obf: bootstrap._cxs
            field_16: number;
            // 858 obf: bootstrap._cwv
            field_7: number;
        } = arg1[var1];
        if (var6.field_16 !== undefined) {
            field_2526![var4.field_7 + 1 + var5 * 2] = var6.field_7;
            field_2526![var4.field_7 + 1 + var5 * 2 + 1] = var6.field_16;
            var5++;
        }
    }
    return var4;
};

// 858 obf: bootstrap.bqk._cxt
BufferHeap.method_13 = (
    arg0: { field_16: number; field_12: unknown[]; field_7: number; field_17: unknown }[],
    arg1: {
        // 858 obf: bootstrap._cwv
        field_7: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_16 !== undefined) {
            for (let var3 = 0; var3 < var2.field_16; var3++) {
                var2.field_12[arg1.field_7 + var2.field_7 + var3] = var2.field_17;
            }
        }
    }
};
