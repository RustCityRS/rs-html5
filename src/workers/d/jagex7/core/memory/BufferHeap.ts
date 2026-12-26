// 855 obf: d.ccj.p
const field_7120 = false;
// 855 obf: d.ccj._dcf
const field_7121 = {
    // 855 obf: d.ccj._dch
    field_7088: Float32Array
};
// 855 obf: d.ccj._dcj
const field_7122 = {
    // 855 obf: d.ccj._dch
    field_7088: Int32Array
};
// 855 obf: d.ccj._dcl
const field_7123 = {
    // 855 obf: d.ccj._dch
    field_7088: Uint32Array
};

// 855 obf: d.ccj.f
// 855 obf: d.ccj
export class BufferHeap {
    private constructor() {}

    // 855 obf: d.ccj._dcf
    static readonly field_7087: { field_7088: unknown } = field_7121;

    // 855 obf: d.ccj._dcj
    static readonly field_7089: { field_7088: unknown } = field_7122;

    // 855 obf: d.ccj._dcl
    static readonly field_7090: { field_7088: unknown } = field_7123;

    // 855 obf: d.ccj._dcm
    static FLOAT32_MIN: number = -3.4 * Math.pow(10, 38);

    // 855 obf: d.ccj._dco
    static FLOAT32_MAX: number = 3.4 * Math.pow(10, 38);

    // 855 obf: d.ccj._dcq
    static readonly INT32_MAX: number = 0x7fffffff;

    // 855 obf: d.ccj._dcr
    static readonly INT32_MIN: number = -0x80000000;

    // 855 obf: d.ccj._dcs
    static readonly UINT32_MAX: number = 0xffffffff;

    // 855 obf: d.ccj._dcu
    static readonly UINT32_MIN: number = 0;

    // 855 obf: d.ccj._dcw
    static readonly BOOLEAN_TRUE: number = 1;

    // 855 obf: d.ccj.BOOLEAN_FALSE
    static BOOLEAN_FALSE: unknown;

    // 855 obf: d.ccj._dcy
    static field_7091: ArrayBuffer | undefined;

    // 855 obf: d.ccj._dcz
    static field_7092: Float32Array | undefined;

    // 855 obf: d.ccj._dda
    static field_7093: Int32Array | undefined;

    // 855 obf: d.ccj._ddb
    static field_7094: Uint32Array | undefined;

    // 855 obf: d.ccj._bg
    static init: (arg0: number) => void;

    // 855 obf: d.ccj._ddh
    static method_5432: (arg0: number) => { field_7086: number };

    // 855 obf: d.ccj._ddr
    static destruct: (arg0: {
        // 855 obf: d._ji
        poolSize: boolean;
    }) => void;

    // 855 obf: d.ccj._dds
    static method_5433: (
        arg0: { field_7086: number; field_7095: number; type: unknown; field_7091: Float32Array | Int32Array | Uint32Array | undefined }[],
        arg1?: {
            // 855 obf: d._dee
            field_7085: number;
        }
    ) => number;

    // 855 obf: d.ccj._ddu
    static method_5434: (
        arg0: { field_7095: number; field_7091: unknown[]; field_7086: number; field_7096: unknown }[],
        arg1: {
            // 855 obf: d._ddl
            field_7086: number;
        }
    ) => void;

    // 855 obf: d.ccj._ddy
    static method_5435: (
        arg0: {
            field_7097: number;
            field_7098: number;
            field_7099: number;
            type: unknown;
            field_7091: Float32Array | Int32Array | Uint32Array | undefined;
        }[]
    ) => void;

    // 855 obf: d.ccj._deg
    static method_5436: (arg0: number, arg1: { field_7095: number; field_7086: number }[]) => { field_7086: number };

    // 855 obf: d.ccj._dej
    static method_5437: (
        arg0: { field_7095: number; field_7091: unknown[]; field_7086: number; field_7096: unknown }[],
        arg1: {
            // 855 obf: d._ddl
            field_7086: number;
        }
    ) => void;
}

BufferHeap.BOOLEAN_FALSE;
// 855 obf: d.ccj.d
const field_7124 = 16777216;
// 855 obf: d.ccj.i
const field_7125 = new Uint32Array([32, 64, 128, 256, 1024, 4096, 16384, 65536, 1048576, field_7124]);
// 855 obf: d.ccj.e
const field_7126 = 524288;
// 855 obf: d.ccj.k
let field_7127: number;
// 855 obf: d.ccj._dcy
let field_7128: ArrayBuffer | undefined = (BufferHeap.field_7091 = undefined);
// 855 obf: d.ccj.j
let field_7129 = 0;
// 855 obf: d.ccj._dcz
let field_7130: Float32Array | undefined = (BufferHeap.field_7092 = undefined);
// 855 obf: d.ccj._dda
let field_7131: Int32Array | undefined = (BufferHeap.field_7093 = undefined);
// 855 obf: d.ccj._ddb
let field_7132: Uint32Array | undefined = (BufferHeap.field_7094 = undefined);
// 855 obf: d.ccj.g
const field_7133 = new Array<{
    field_7100: number;
    field_7101: { field_7102: number; field_7086: number; poolSize: boolean }[];
    field_7103: number;
}>(field_7125.length);

// 855 obf: d.ccj._bg
BufferHeap.init = (arg0: number): void => {
    field_7127 = arg0;
    field_7128 = BufferHeap.field_7091 = new ArrayBuffer(field_7127);
    field_7130 = BufferHeap.field_7092 = new Float32Array(field_7128);
    field_7131 = BufferHeap.field_7093 = new Int32Array(field_7128);
    field_7132 = BufferHeap.field_7094 = new Uint32Array(field_7128);
    for (let var1 = 0; var1 < field_7125.length; var1++) {
        let var2 = field_7126 / field_7125[var1];
        if (var2 < 1) {
            var2 = 1;
        }
        field_7133[var1] = {
            field_7100: field_7125[var1],
            field_7101: new Array<{ field_7102: number; field_7086: number; poolSize: boolean }>(var2),
            field_7103: 0
        };
    }
    const var3 = new Float32Array(2);
    var3[0] = BufferHeap.FLOAT32_MIN;
    var3[1] = BufferHeap.FLOAT32_MAX;
    BufferHeap.FLOAT32_MIN = var3[0];
    BufferHeap.FLOAT32_MAX = var3[1];
};

// 855 obf: d.ccj._ddh
BufferHeap.method_5432 = (arg0: number) => {
    if (arg0 > field_7124) {
        throw new Error('892 ' + arg0);
    }
    if (arg0 + field_7129 > field_7127) {
        throw new Error('893 ');
    }
    let var1 = 0;
    let var2 = field_7125[var1];
    while (var2 < arg0) {
        var2 = field_7125[++var1];
    }
    const var3 = field_7133[var1];
    if (var3.field_7103 === var3.field_7101.length) {
        let var4 = field_7126 / var2;
        if (var4 < 1) {
            var4 = 1;
        }
        var3.field_7101 = (
            var3.field_7101.concat as ((arg0: unknown[]) => { field_7102: number; field_7086: number; poolSize: boolean }[]) &
                typeof var3.field_7101.concat
        )(new Array<unknown>(var4));
    }
    const var5 = (var3.field_7101[var3.field_7103++] = {
        field_7102: var2,
        field_7086: field_7129 / 4,
        poolSize: true
    });
    field_7129 += var2;
    return var5;
};
// 855 obf: d.ccj.h
const method_5444 = BufferHeap.method_5432;

// 855 obf: d.ccj._ddr
BufferHeap.destruct = (arg0: {
    // 855 obf: d._ji
    poolSize: boolean;
}): void => {
    arg0.poolSize = false;
};

// 855 obf: d.ccj._dds
BufferHeap.method_5433 = (
    arg0: { field_7086: number; field_7095: number; type: unknown; field_7091: Float32Array | Int32Array | Uint32Array | undefined }[],
    arg1?: {
        // 855 obf: d._dee
        field_7085: number;
    }
): number => {
    let var1 = 0;
    if (arg1 !== undefined) {
        var1 += 4;
        var1 += arg1.field_7085 * 8;
    }
    let var2 = var1;
    for (const var3 in arg0) {
        const var4 = arg0[var3];
        var4.field_7086 = var2 / 4;
        if (var4.field_7095 === undefined) {
            var2 += 4;
        } else {
            var2 += var4.field_7095 * 4;
        }
        if (var4.type === field_7121) {
            var4.field_7091 = field_7130;
        } else if (var4.type === field_7122) {
            var4.field_7091 = field_7131;
        } else if (var4.type === field_7123) {
            var4.field_7091 = field_7132;
        }
    }
    return var2;
};

// 855 obf: d.ccj._ddu
BufferHeap.method_5434 = (
    arg0: { field_7095: number; field_7091: unknown[]; field_7086: number; field_7096: unknown }[],
    arg1: {
        // 855 obf: d._ddl
        field_7086: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_7095 === undefined) {
            var2.field_7091[arg1.field_7086 + var2.field_7086] = var2.field_7096;
        } else {
            for (let var3 = 0; var3 < var2.field_7095; var3++) {
                var2.field_7091[arg1.field_7086 + var2.field_7086 + var3] = var2.field_7096;
            }
        }
    }
};

// 855 obf: d.ccj._ddy
BufferHeap.method_5435 = (
    arg0: {
        field_7097: number;
        field_7098: number;
        field_7099: number;
        type: unknown;
        field_7091: Float32Array | Int32Array | Uint32Array | undefined;
    }[]
): void => {
    let var1 = 0;
    for (const var2 in arg0) {
        const var3 = arg0[var2];
        var3.field_7097 = var1++;
        var3.field_7098 = 1 + 2 * var3.field_7097;
        var3.field_7099 = 1 + 2 * var3.field_7097 + 1;
        if (var3.type === field_7121) {
            var3.field_7091 = field_7130;
        } else if (var3.type === field_7122) {
            var3.field_7091 = field_7131;
        } else if (var3.type === field_7123) {
            var3.field_7091 = field_7132;
        }
    }
    (arg0 as typeof arg0 & { field_7085: number }).field_7085 = var1;
};

// 855 obf: d.ccj._deg
BufferHeap.method_5436 = (arg0: number, arg1: { field_7095: number; field_7086: number }[]) => {
    let var1: string;

    let var2 = arg0;
    for (var1 in arg1) {
        const var3: {
            // 855 obf: d._dei
            field_7095: number;
            // 855 obf: d._ddl
            field_7086: number;
        } = arg1[var1];
        if (var3.field_7095 !== undefined) {
            var3.field_7086 = var2 / 4;
            var2 += var3.field_7095 * 4;
        }
    }
    const var4 = method_5444(var2);
    field_7132![var4.field_7086] = (arg1 as typeof arg1 & { field_7085: number }).field_7085;
    let var5 = 0;
    for (var1 in arg1) {
        const var6: {
            // 855 obf: d._dei
            field_7095: number;
            // 855 obf: d._ddl
            field_7086: number;
        } = arg1[var1];
        if (var6.field_7095 !== undefined) {
            field_7132![var4.field_7086 + 1 + var5 * 2] = var6.field_7086;
            field_7132![var4.field_7086 + 1 + var5 * 2 + 1] = var6.field_7095;
            var5++;
        }
    }
    return var4;
};

// 855 obf: d.ccj._dej
BufferHeap.method_5437 = (
    arg0: { field_7095: number; field_7091: unknown[]; field_7086: number; field_7096: unknown }[],
    arg1: {
        // 855 obf: d._ddl
        field_7086: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_7095 !== undefined) {
            for (let var3 = 0; var3 < var2.field_7095; var3++) {
                var2.field_7091[arg1.field_7086 + var2.field_7086 + var3] = var2.field_7096;
            }
        }
    }
};
