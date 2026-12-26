// 789 obf: bootstrap.buo.r
const field_4242 = false;
// 789 obf: bootstrap.buo._cuc
const field_4243 = {
    // 789 obf: bootstrap.buo._cud
    field_67: Float32Array
};
// 789 obf: bootstrap.buo._cuf
const field_4244 = {
    // 789 obf: bootstrap.buo._cud
    field_67: Int32Array
};
// 789 obf: bootstrap.buo._cuh
const field_4245 = {
    // 789 obf: bootstrap.buo._cud
    field_67: Uint32Array
};

// Candidate method: _bi = init

// 789 obf: bootstrap.buo.d
// 789 obf: bootstrap.buo
export class BufferHeap {
    private constructor() {}

    // 789 obf: bootstrap.buo._cuc
    static readonly field_66: { field_67: unknown } = field_4243;

    // 789 obf: bootstrap.buo._cuf
    static readonly field_68: { field_67: unknown } = field_4244;

    // 789 obf: bootstrap.buo._cuh
    static readonly field_69: { field_67: unknown } = field_4245;

    // 789 obf: bootstrap.buo._cuj
    static field_70: number = -3.4 * Math.pow(10, 38);

    // 789 obf: bootstrap.buo._cul
    static field_71: number = 3.4 * Math.pow(10, 38);

    // 789 obf: bootstrap.buo._cun
    static readonly field_72: number = 0x7fffffff;

    // 789 obf: bootstrap.buo._cup
    static readonly field_73: number = -0x80000000;

    // 789 obf: bootstrap.buo._cuq
    static readonly field_74: number = 0xffffffff;

    // 789 obf: bootstrap.buo._cus
    static readonly field_75: number = 0;

    // 789 obf: bootstrap.buo._cut
    static readonly field_76: number = 1;

    // 789 obf: bootstrap.buo.BOOLEAN_FALSE
    static BOOLEAN_FALSE: unknown;

    // 789 obf: bootstrap.buo._cuv
    static field_77: ArrayBuffer | undefined;

    // 789 obf: bootstrap.buo._cux
    static field_78: Float32Array | undefined;

    // 789 obf: bootstrap.buo._cuz
    static field_79: Int32Array | undefined;

    // 789 obf: bootstrap.buo._cva
    static field_80: Uint32Array | undefined;

    // 789 obf: bootstrap.buo._bi
    static method_27: (arg0: number) => void;

    // 789 obf: bootstrap.buo._cvh
    static method_28: (arg0: number) => { field_65: number };

    // 789 obf: bootstrap.buo._cvr
    static method_29: (arg0: {
        // 789 obf: bootstrap._cvm
        field_63: boolean;
    }) => void;

    // 789 obf: bootstrap.buo._cvt
    static method_30: (
        arg0: { field_65: number; field_81: number; type: unknown; field_77: Float32Array | Int32Array | Uint32Array | undefined }[],
        arg1?: {
            // 789 obf: bootstrap._cwg
            field_64: number;
        }
    ) => number;

    // 789 obf: bootstrap.buo._cvv
    static method_31: (
        arg0: { field_81: number; field_77: unknown[]; field_65: number; field_82: unknown }[],
        arg1: {
            // 789 obf: bootstrap._cvk
            field_65: number;
        }
    ) => void;

    // 789 obf: bootstrap.buo._cvy
    static method_32: (
        arg0: {
            field_83: number;
            field_84: number;
            field_85: number;
            type: unknown;
            field_77: Float32Array | Int32Array | Uint32Array | undefined;
        }[]
    ) => void;

    // 789 obf: bootstrap.buo._cwi
    static method_33: (arg0: number, arg1: { field_81: number; field_65: number }[]) => { field_65: number };

    // 789 obf: bootstrap.buo._cwm
    static method_34: (
        arg0: { field_81: number; field_77: unknown[]; field_65: number; field_82: unknown }[],
        arg1: {
            // 789 obf: bootstrap._cvk
            field_65: number;
        }
    ) => void;
}

BufferHeap.BOOLEAN_FALSE;
// 789 obf: bootstrap.buo.b
const field_4246 = 16777216;
// 789 obf: bootstrap.buo.i
const field_4247 = new Uint32Array([32, 64, 128, 256, 1024, 4096, 16384, 65536, 1048576, field_4246]);
// 789 obf: bootstrap.buo.c
const field_4248 = 524288;
// 789 obf: bootstrap.buo.o
let field_4249: number;
// 789 obf: bootstrap.buo._cuv
let field_4250: ArrayBuffer | undefined = (BufferHeap.field_77 = undefined);
// 789 obf: bootstrap.buo.k
let field_4251 = 0;
// 789 obf: bootstrap.buo._cux
let field_4252: Float32Array | undefined = (BufferHeap.field_78 = undefined);
// 789 obf: bootstrap.buo._cuz
let field_4253: Int32Array | undefined = (BufferHeap.field_79 = undefined);
// 789 obf: bootstrap.buo._cva
let field_4254: Uint32Array | undefined = (BufferHeap.field_80 = undefined);
// 789 obf: bootstrap.buo.f
const field_4255 = new Array<{ field_86: number; field_87: { field_88: number; field_65: number; field_63: boolean }[]; field_89: number }>(
    field_4247.length
);

// 789 obf: bootstrap.buo._bi
BufferHeap.method_27 = (arg0: number): void => {
    field_4249 = arg0;
    field_4250 = BufferHeap.field_77 = new ArrayBuffer(field_4249);
    field_4252 = BufferHeap.field_78 = new Float32Array(field_4250);
    field_4253 = BufferHeap.field_79 = new Int32Array(field_4250);
    field_4254 = BufferHeap.field_80 = new Uint32Array(field_4250);
    for (let var1 = 0; var1 < field_4247.length; var1++) {
        let var2 = field_4248 / field_4247[var1];
        if (var2 < 1) {
            var2 = 1;
        }
        field_4255[var1] = {
            field_86: field_4247[var1],
            field_87: new Array<{ field_88: number; field_65: number; field_63: boolean }>(var2),
            field_89: 0
        };
    }
    const var3 = new Float32Array(2);
    var3[0] = BufferHeap.field_70;
    var3[1] = BufferHeap.field_71;
    BufferHeap.field_70 = var3[0];
    BufferHeap.field_71 = var3[1];
};

// 789 obf: bootstrap.buo._cvh
BufferHeap.method_28 = (arg0: number) => {
    if (arg0 > field_4246) {
        throw new Error('505 ' + arg0);
    }
    if (arg0 + field_4251 > field_4249) {
        throw new Error('506 ');
    }
    let var1 = 0;
    let var2 = field_4247[var1];
    while (var2 < arg0) {
        var2 = field_4247[++var1];
    }
    const var3 = field_4255[var1];
    if (var3.field_89 === var3.field_87.length) {
        let var4 = field_4248 / var2;
        if (var4 < 1) {
            var4 = 1;
        }
        var3.field_87 = (
            var3.field_87.concat as ((arg0: unknown[]) => { field_88: number; field_65: number; field_63: boolean }[]) &
                typeof var3.field_87.concat
        )(new Array<unknown>(var4));
    }
    const var5 = (var3.field_87[var3.field_89++] = {
        field_88: var2,
        field_65: field_4251 / 4,
        field_63: true
    });
    field_4251 += var2;
    return var5;
};
// 789 obf: bootstrap.buo.a
const method_3982 = BufferHeap.method_28;

// 789 obf: bootstrap.buo._cvr
BufferHeap.method_29 = (arg0: {
    // 789 obf: bootstrap._cvm
    field_63: boolean;
}): void => {
    arg0.field_63 = false;
};

// 789 obf: bootstrap.buo._cvt
BufferHeap.method_30 = (
    arg0: { field_65: number; field_81: number; type: unknown; field_77: Float32Array | Int32Array | Uint32Array | undefined }[],
    arg1?: {
        // 789 obf: bootstrap._cwg
        field_64: number;
    }
): number => {
    let var1 = 0;
    if (arg1 !== undefined) {
        var1 += 4;
        var1 += arg1.field_64 * 8;
    }
    let var2 = var1;
    for (const var3 in arg0) {
        const var4 = arg0[var3];
        var4.field_65 = var2 / 4;
        if (var4.field_81 === undefined) {
            var2 += 4;
        } else {
            var2 += var4.field_81 * 4;
        }
        if (var4.type === field_4243) {
            var4.field_77 = field_4252;
        } else if (var4.type === field_4244) {
            var4.field_77 = field_4253;
        } else if (var4.type === field_4245) {
            var4.field_77 = field_4254;
        }
    }
    return var2;
};

// 789 obf: bootstrap.buo._cvv
BufferHeap.method_31 = (
    arg0: { field_81: number; field_77: unknown[]; field_65: number; field_82: unknown }[],
    arg1: {
        // 789 obf: bootstrap._cvk
        field_65: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_81 === undefined) {
            var2.field_77[arg1.field_65 + var2.field_65] = var2.field_82;
        } else {
            for (let var3 = 0; var3 < var2.field_81; var3++) {
                var2.field_77[arg1.field_65 + var2.field_65 + var3] = var2.field_82;
            }
        }
    }
};

// 789 obf: bootstrap.buo._cvy
BufferHeap.method_32 = (
    arg0: {
        field_83: number;
        field_84: number;
        field_85: number;
        type: unknown;
        field_77: Float32Array | Int32Array | Uint32Array | undefined;
    }[]
): void => {
    let var1 = 0;
    for (const var2 in arg0) {
        const var3 = arg0[var2];
        var3.field_83 = var1++;
        var3.field_84 = 1 + 2 * var3.field_83;
        var3.field_85 = 1 + 2 * var3.field_83 + 1;
        if (var3.type === field_4243) {
            var3.field_77 = field_4252;
        } else if (var3.type === field_4244) {
            var3.field_77 = field_4253;
        } else if (var3.type === field_4245) {
            var3.field_77 = field_4254;
        }
    }
    (arg0 as typeof arg0 & { field_64: number }).field_64 = var1;
};

// 789 obf: bootstrap.buo._cwi
BufferHeap.method_33 = (arg0: number, arg1: { field_81: number; field_65: number }[]) => {
    let var1: string;

    let var2 = arg0;
    for (var1 in arg1) {
        const var3: {
            // 789 obf: bootstrap._cwk
            field_81: number;
            // 789 obf: bootstrap._cvk
            field_65: number;
        } = arg1[var1];
        if (var3.field_81 !== undefined) {
            var3.field_65 = var2 / 4;
            var2 += var3.field_81 * 4;
        }
    }
    const var4 = method_3982(var2);
    field_4254![var4.field_65] = (arg1 as typeof arg1 & { field_64: number }).field_64;
    let var5 = 0;
    for (var1 in arg1) {
        const var6: {
            // 789 obf: bootstrap._cwk
            field_81: number;
            // 789 obf: bootstrap._cvk
            field_65: number;
        } = arg1[var1];
        if (var6.field_81 !== undefined) {
            field_4254![var4.field_65 + 1 + var5 * 2] = var6.field_65;
            field_4254![var4.field_65 + 1 + var5 * 2 + 1] = var6.field_81;
            var5++;
        }
    }
    return var4;
};

// 789 obf: bootstrap.buo._cwm
BufferHeap.method_34 = (
    arg0: { field_81: number; field_77: unknown[]; field_65: number; field_82: unknown }[],
    arg1: {
        // 789 obf: bootstrap._cvk
        field_65: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_81 !== undefined) {
            for (let var3 = 0; var3 < var2.field_81; var3++) {
                var2.field_77[arg1.field_65 + var2.field_65 + var3] = var2.field_82;
            }
        }
    }
};
