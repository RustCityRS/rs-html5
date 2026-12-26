// 789 obf: c.ccj.p
const field_41 = false;
// 789 obf: c.ccj._dcf
const field_42 = {
    // 789 obf: c.ccj._dch
    field_9: Float32Array
};
// 789 obf: c.ccj._dcj
const field_43 = {
    // 789 obf: c.ccj._dch
    field_9: Int32Array
};
// 789 obf: c.ccj._dcl
const field_44 = {
    // 789 obf: c.ccj._dch
    field_9: Uint32Array
};

// 789 obf: c.ccj.f
// 789 obf: c.ccj
export class BufferHeap {
    private constructor() {}

    // 789 obf: c.ccj._dcf
    static readonly field_8: { field_9: unknown } = field_42;

    // 789 obf: c.ccj._dcj
    static readonly field_10: { field_9: unknown } = field_43;

    // 789 obf: c.ccj._dcl
    static readonly field_11: { field_9: unknown } = field_44;

    // 789 obf: c.ccj._dcm
    static FLOAT32_MIN: number = -3.4 * Math.pow(10, 38);

    // 789 obf: c.ccj._dco
    static FLOAT32_MAX: number = 3.4 * Math.pow(10, 38);

    // 789 obf: c.ccj._dcq
    static readonly INT32_MAX: number = 0x7fffffff;

    // 789 obf: c.ccj._dcr
    static readonly INT32_MIN: number = -0x80000000;

    // 789 obf: c.ccj._dcs
    static readonly UINT32_MAX: number = 0xffffffff;

    // 789 obf: c.ccj._dcu
    static readonly UINT32_MIN: number = 0;

    // 789 obf: c.ccj._dcw
    static readonly BOOLEAN_TRUE: number = 1;

    // 789 obf: c.ccj.BOOLEAN_FALSE
    static BOOLEAN_FALSE: unknown;

    // 789 obf: c.ccj._dcy
    static field_12: ArrayBuffer | undefined;

    // 789 obf: c.ccj._dcz
    static field_13: Float32Array | undefined;

    // 789 obf: c.ccj._dda
    static field_14: Int32Array | undefined;

    // 789 obf: c.ccj._ddb
    static field_15: Uint32Array | undefined;

    // 789 obf: c.ccj._bg
    static init: (arg0: number) => void;

    // 789 obf: c.ccj._ddh
    static method_6: (arg0: number) => { field_7: number };

    // 789 obf: c.ccj._ddr
    static destruct: (arg0: {
        // 789 obf: c._ji
        poolSize: boolean;
    }) => void;

    // 789 obf: c.ccj._dds
    static method_7: (
        arg0: { field_7: number; field_16: number; type: unknown; field_12: Float32Array | Int32Array | Uint32Array | undefined }[],
        arg1?: {
            // 789 obf: c._dee
            field_6: number;
        }
    ) => number;

    // 789 obf: c.ccj._ddu
    static method_8: (
        arg0: { field_16: number; field_12: unknown[]; field_7: number; field_17: unknown }[],
        arg1: {
            // 789 obf: c._ddl
            field_7: number;
        }
    ) => void;

    // 789 obf: c.ccj._ddy
    static method_9: (
        arg0: {
            field_18: number;
            field_19: number;
            field_20: number;
            type: unknown;
            field_12: Float32Array | Int32Array | Uint32Array | undefined;
        }[]
    ) => void;

    // 789 obf: c.ccj._deg
    static method_10: (arg0: number, arg1: { field_16: number; field_7: number }[]) => { field_7: number };

    // 789 obf: c.ccj._dej
    static method_11: (
        arg0: { field_16: number; field_12: unknown[]; field_7: number; field_17: unknown }[],
        arg1: {
            // 789 obf: c._ddl
            field_7: number;
        }
    ) => void;
}

BufferHeap.BOOLEAN_FALSE;
// 789 obf: c.ccj.d
const field_45 = 16777216;
// 789 obf: c.ccj.i
const field_46 = new Uint32Array([32, 64, 128, 256, 1024, 4096, 16384, 65536, 1048576, field_45]);
// 789 obf: c.ccj.e
const field_47 = 524288;
// 789 obf: c.ccj.k
let field_48: number;
// 789 obf: c.ccj._dcy
let field_49: ArrayBuffer | undefined = (BufferHeap.field_12 = undefined);
// 789 obf: c.ccj.j
let field_50 = 0;
// 789 obf: c.ccj._dcz
let field_51: Float32Array | undefined = (BufferHeap.field_13 = undefined);
// 789 obf: c.ccj._dda
let field_52: Int32Array | undefined = (BufferHeap.field_14 = undefined);
// 789 obf: c.ccj._ddb
let field_53: Uint32Array | undefined = (BufferHeap.field_15 = undefined);
// 789 obf: c.ccj.g
const field_54 = new Array<{ field_21: number; field_22: { field_23: number; field_7: number; poolSize: boolean }[]; field_24: number }>(
    field_46.length
);

// 789 obf: c.ccj._bg
BufferHeap.init = (arg0: number): void => {
    field_48 = arg0;
    field_49 = BufferHeap.field_12 = new ArrayBuffer(field_48);
    field_51 = BufferHeap.field_13 = new Float32Array(field_49);
    field_52 = BufferHeap.field_14 = new Int32Array(field_49);
    field_53 = BufferHeap.field_15 = new Uint32Array(field_49);
    for (let var1 = 0; var1 < field_46.length; var1++) {
        let var2 = field_47 / field_46[var1];
        if (var2 < 1) {
            var2 = 1;
        }
        field_54[var1] = {
            field_21: field_46[var1],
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

// 789 obf: c.ccj._ddh
BufferHeap.method_6 = (arg0: number) => {
    if (arg0 > field_45) {
        throw new Error('892 ' + arg0);
    }
    if (arg0 + field_50 > field_48) {
        throw new Error('893 ');
    }
    let var1 = 0;
    let var2 = field_46[var1];
    while (var2 < arg0) {
        var2 = field_46[++var1];
    }
    const var3 = field_54[var1];
    if (var3.field_24 === var3.field_22.length) {
        let var4 = field_47 / var2;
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
        field_7: field_50 / 4,
        poolSize: true
    });
    field_50 += var2;
    return var5;
};
// 789 obf: c.ccj.h
const method_18 = BufferHeap.method_6;

// 789 obf: c.ccj._ddr
BufferHeap.destruct = (arg0: {
    // 789 obf: c._ji
    poolSize: boolean;
}): void => {
    arg0.poolSize = false;
};

// 789 obf: c.ccj._dds
BufferHeap.method_7 = (
    arg0: { field_7: number; field_16: number; type: unknown; field_12: Float32Array | Int32Array | Uint32Array | undefined }[],
    arg1?: {
        // 789 obf: c._dee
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
        if (var4.type === field_42) {
            var4.field_12 = field_51;
        } else if (var4.type === field_43) {
            var4.field_12 = field_52;
        } else if (var4.type === field_44) {
            var4.field_12 = field_53;
        }
    }
    return var2;
};

// 789 obf: c.ccj._ddu
BufferHeap.method_8 = (
    arg0: { field_16: number; field_12: unknown[]; field_7: number; field_17: unknown }[],
    arg1: {
        // 789 obf: c._ddl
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

// 789 obf: c.ccj._ddy
BufferHeap.method_9 = (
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
        if (var3.type === field_42) {
            var3.field_12 = field_51;
        } else if (var3.type === field_43) {
            var3.field_12 = field_52;
        } else if (var3.type === field_44) {
            var3.field_12 = field_53;
        }
    }
    (arg0 as typeof arg0 & { field_6: number }).field_6 = var1;
};

// 789 obf: c.ccj._deg
BufferHeap.method_10 = (arg0: number, arg1: { field_16: number; field_7: number }[]) => {
    let var1: string;

    let var2 = arg0;
    for (var1 in arg1) {
        const var3: {
            // 789 obf: c._dei
            field_16: number;
            // 789 obf: c._ddl
            field_7: number;
        } = arg1[var1];
        if (var3.field_16 !== undefined) {
            var3.field_7 = var2 / 4;
            var2 += var3.field_16 * 4;
        }
    }
    const var4 = method_18(var2);
    field_53![var4.field_7] = (arg1 as typeof arg1 & { field_6: number }).field_6;
    let var5 = 0;
    for (var1 in arg1) {
        const var6: {
            // 789 obf: c._dei
            field_16: number;
            // 789 obf: c._ddl
            field_7: number;
        } = arg1[var1];
        if (var6.field_16 !== undefined) {
            field_53![var4.field_7 + 1 + var5 * 2] = var6.field_7;
            field_53![var4.field_7 + 1 + var5 * 2 + 1] = var6.field_16;
            var5++;
        }
    }
    return var4;
};

// 789 obf: c.ccj._dej
BufferHeap.method_11 = (
    arg0: { field_16: number; field_12: unknown[]; field_7: number; field_17: unknown }[],
    arg1: {
        // 789 obf: c._ddl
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
