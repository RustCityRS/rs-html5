// 854 obf: d.ccj.p
const field_7130 = false;
// 854 obf: d.ccj._dcf
const field_7131 = {
    // 854 obf: d.ccj._dch
    field_7098: Float32Array
};
// 854 obf: d.ccj._dcj
const field_7132 = {
    // 854 obf: d.ccj._dch
    field_7098: Int32Array
};
// 854 obf: d.ccj._dcl
const field_7133 = {
    // 854 obf: d.ccj._dch
    field_7098: Uint32Array
};

// 854 obf: d.ccj.f
// 854 obf: d.ccj
export class BufferHeap {
    private constructor() {}

    // 854 obf: d.ccj._dcf
    static readonly field_7097: { field_7098: unknown } = field_7131;

    // 854 obf: d.ccj._dcj
    static readonly field_7099: { field_7098: unknown } = field_7132;

    // 854 obf: d.ccj._dcl
    static readonly field_7100: { field_7098: unknown } = field_7133;

    // 854 obf: d.ccj._dcm
    static FLOAT32_MIN: number = -3.4 * Math.pow(10, 38);

    // 854 obf: d.ccj._dco
    static FLOAT32_MAX: number = 3.4 * Math.pow(10, 38);

    // 854 obf: d.ccj._dcq
    static readonly INT32_MAX: number = 0x7fffffff;

    // 854 obf: d.ccj._dcr
    static readonly INT32_MIN: number = -0x80000000;

    // 854 obf: d.ccj._dcs
    static readonly UINT32_MAX: number = 0xffffffff;

    // 854 obf: d.ccj._dcu
    static readonly UINT32_MIN: number = 0;

    // 854 obf: d.ccj._dcw
    static readonly BOOLEAN_TRUE: number = 1;

    // 854 obf: d.ccj.BOOLEAN_FALSE
    static BOOLEAN_FALSE: unknown;

    // 854 obf: d.ccj._dcy
    static field_7101: ArrayBuffer | undefined;

    // 854 obf: d.ccj._dcz
    static field_7102: Float32Array | undefined;

    // 854 obf: d.ccj._dda
    static field_7103: Int32Array | undefined;

    // 854 obf: d.ccj._ddb
    static field_7104: Uint32Array | undefined;

    // 854 obf: d.ccj._bg
    static init: (arg0: number) => void;

    // 854 obf: d.ccj._ddh
    static method_5424: (arg0: number) => { field_7096: number };

    // 854 obf: d.ccj._ddr
    static destruct: (arg0: {
        // 854 obf: d._ji
        poolSize: boolean;
    }) => void;

    // 854 obf: d.ccj._dds
    static method_5425: (
        arg0: { field_7096: number; field_7105: number; type: unknown; field_7101: Float32Array | Int32Array | Uint32Array | undefined }[],
        arg1?: {
            // 854 obf: d._dee
            field_7095: number;
        }
    ) => number;

    // 854 obf: d.ccj._ddu
    static method_5426: (
        arg0: { field_7105: number; field_7101: unknown[]; field_7096: number; field_7106: unknown }[],
        arg1: {
            // 854 obf: d._ddl
            field_7096: number;
        }
    ) => void;

    // 854 obf: d.ccj._ddy
    static method_5427: (
        arg0: {
            field_7107: number;
            field_7108: number;
            field_7109: number;
            type: unknown;
            field_7101: Float32Array | Int32Array | Uint32Array | undefined;
        }[]
    ) => void;

    // 854 obf: d.ccj._deg
    static method_5428: (arg0: number, arg1: { field_7105: number; field_7096: number }[]) => { field_7096: number };

    // 854 obf: d.ccj._dej
    static method_5429: (
        arg0: { field_7105: number; field_7101: unknown[]; field_7096: number; field_7106: unknown }[],
        arg1: {
            // 854 obf: d._ddl
            field_7096: number;
        }
    ) => void;
}

BufferHeap.BOOLEAN_FALSE;
// 854 obf: d.ccj.d
const field_7134 = 16777216;
// 854 obf: d.ccj.i
const field_7135 = new Uint32Array([32, 64, 128, 256, 1024, 4096, 16384, 65536, 1048576, field_7134]);
// 854 obf: d.ccj.e
const field_7136 = 524288;
// 854 obf: d.ccj.k
let field_7137: number;
// 854 obf: d.ccj._dcy
let field_7138: ArrayBuffer | undefined = (BufferHeap.field_7101 = undefined);
// 854 obf: d.ccj.j
let field_7139 = 0;
// 854 obf: d.ccj._dcz
let field_7140: Float32Array | undefined = (BufferHeap.field_7102 = undefined);
// 854 obf: d.ccj._dda
let field_7141: Int32Array | undefined = (BufferHeap.field_7103 = undefined);
// 854 obf: d.ccj._ddb
let field_7142: Uint32Array | undefined = (BufferHeap.field_7104 = undefined);
// 854 obf: d.ccj.g
const field_7143 = new Array<{
    field_7110: number;
    field_7111: { field_7112: number; field_7096: number; poolSize: boolean }[];
    field_7113: number;
}>(field_7135.length);

// 854 obf: d.ccj._bg
BufferHeap.init = (arg0: number): void => {
    field_7137 = arg0;
    field_7138 = BufferHeap.field_7101 = new ArrayBuffer(field_7137);
    field_7140 = BufferHeap.field_7102 = new Float32Array(field_7138);
    field_7141 = BufferHeap.field_7103 = new Int32Array(field_7138);
    field_7142 = BufferHeap.field_7104 = new Uint32Array(field_7138);
    for (let var1 = 0; var1 < field_7135.length; var1++) {
        let var2 = field_7136 / field_7135[var1];
        if (var2 < 1) {
            var2 = 1;
        }
        field_7143[var1] = {
            field_7110: field_7135[var1],
            field_7111: new Array<{ field_7112: number; field_7096: number; poolSize: boolean }>(var2),
            field_7113: 0
        };
    }
    const var3 = new Float32Array(2);
    var3[0] = BufferHeap.FLOAT32_MIN;
    var3[1] = BufferHeap.FLOAT32_MAX;
    BufferHeap.FLOAT32_MIN = var3[0];
    BufferHeap.FLOAT32_MAX = var3[1];
};

// 854 obf: d.ccj._ddh
BufferHeap.method_5424 = (arg0: number) => {
    if (arg0 > field_7134) {
        throw new Error('892 ' + arg0);
    }
    if (arg0 + field_7139 > field_7137) {
        throw new Error('893 ');
    }
    let var1 = 0;
    let var2 = field_7135[var1];
    while (var2 < arg0) {
        var2 = field_7135[++var1];
    }
    const var3 = field_7143[var1];
    if (var3.field_7113 === var3.field_7111.length) {
        let var4 = field_7136 / var2;
        if (var4 < 1) {
            var4 = 1;
        }
        var3.field_7111 = (
            var3.field_7111.concat as ((arg0: unknown[]) => { field_7112: number; field_7096: number; poolSize: boolean }[]) &
                typeof var3.field_7111.concat
        )(new Array<unknown>(var4));
    }
    const var5 = (var3.field_7111[var3.field_7113++] = {
        field_7112: var2,
        field_7096: field_7139 / 4,
        poolSize: true
    });
    field_7139 += var2;
    return var5;
};
// 854 obf: d.ccj.h
const method_5436 = BufferHeap.method_5424;

// 854 obf: d.ccj._ddr
BufferHeap.destruct = (arg0: {
    // 854 obf: d._ji
    poolSize: boolean;
}): void => {
    arg0.poolSize = false;
};

// 854 obf: d.ccj._dds
BufferHeap.method_5425 = (
    arg0: { field_7096: number; field_7105: number; type: unknown; field_7101: Float32Array | Int32Array | Uint32Array | undefined }[],
    arg1?: {
        // 854 obf: d._dee
        field_7095: number;
    }
): number => {
    let var1 = 0;
    if (arg1 !== undefined) {
        var1 += 4;
        var1 += arg1.field_7095 * 8;
    }
    let var2 = var1;
    for (const var3 in arg0) {
        const var4 = arg0[var3];
        var4.field_7096 = var2 / 4;
        if (var4.field_7105 === undefined) {
            var2 += 4;
        } else {
            var2 += var4.field_7105 * 4;
        }
        if (var4.type === field_7131) {
            var4.field_7101 = field_7140;
        } else if (var4.type === field_7132) {
            var4.field_7101 = field_7141;
        } else if (var4.type === field_7133) {
            var4.field_7101 = field_7142;
        }
    }
    return var2;
};

// 854 obf: d.ccj._ddu
BufferHeap.method_5426 = (
    arg0: { field_7105: number; field_7101: unknown[]; field_7096: number; field_7106: unknown }[],
    arg1: {
        // 854 obf: d._ddl
        field_7096: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_7105 === undefined) {
            var2.field_7101[arg1.field_7096 + var2.field_7096] = var2.field_7106;
        } else {
            for (let var3 = 0; var3 < var2.field_7105; var3++) {
                var2.field_7101[arg1.field_7096 + var2.field_7096 + var3] = var2.field_7106;
            }
        }
    }
};

// 854 obf: d.ccj._ddy
BufferHeap.method_5427 = (
    arg0: {
        field_7107: number;
        field_7108: number;
        field_7109: number;
        type: unknown;
        field_7101: Float32Array | Int32Array | Uint32Array | undefined;
    }[]
): void => {
    let var1 = 0;
    for (const var2 in arg0) {
        const var3 = arg0[var2];
        var3.field_7107 = var1++;
        var3.field_7108 = 1 + 2 * var3.field_7107;
        var3.field_7109 = 1 + 2 * var3.field_7107 + 1;
        if (var3.type === field_7131) {
            var3.field_7101 = field_7140;
        } else if (var3.type === field_7132) {
            var3.field_7101 = field_7141;
        } else if (var3.type === field_7133) {
            var3.field_7101 = field_7142;
        }
    }
    (arg0 as typeof arg0 & { field_7095: number }).field_7095 = var1;
};

// 854 obf: d.ccj._deg
BufferHeap.method_5428 = (arg0: number, arg1: { field_7105: number; field_7096: number }[]) => {
    let var1: string;

    let var2 = arg0;
    for (var1 in arg1) {
        const var3: {
            // 854 obf: d._dei
            field_7105: number;
            // 854 obf: d._ddl
            field_7096: number;
        } = arg1[var1];
        if (var3.field_7105 !== undefined) {
            var3.field_7096 = var2 / 4;
            var2 += var3.field_7105 * 4;
        }
    }
    const var4 = method_5436(var2);
    field_7142![var4.field_7096] = (arg1 as typeof arg1 & { field_7095: number }).field_7095;
    let var5 = 0;
    for (var1 in arg1) {
        const var6: {
            // 854 obf: d._dei
            field_7105: number;
            // 854 obf: d._ddl
            field_7096: number;
        } = arg1[var1];
        if (var6.field_7105 !== undefined) {
            field_7142![var4.field_7096 + 1 + var5 * 2] = var6.field_7096;
            field_7142![var4.field_7096 + 1 + var5 * 2 + 1] = var6.field_7105;
            var5++;
        }
    }
    return var4;
};

// 854 obf: d.ccj._dej
BufferHeap.method_5429 = (
    arg0: { field_7105: number; field_7101: unknown[]; field_7096: number; field_7106: unknown }[],
    arg1: {
        // 854 obf: d._ddl
        field_7096: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_7105 !== undefined) {
            for (let var3 = 0; var3 < var2.field_7105; var3++) {
                var2.field_7101[arg1.field_7096 + var2.field_7096 + var3] = var2.field_7106;
            }
        }
    }
};
