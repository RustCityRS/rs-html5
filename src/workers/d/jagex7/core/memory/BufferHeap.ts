// 822 obf: d.ccj.p
const field_7149 = false;
// 822 obf: d.ccj._dcf
const field_7150 = {
    // 822 obf: d.ccj._dch
    field_7117: Float32Array
};
// 822 obf: d.ccj._dcj
const field_7151 = {
    // 822 obf: d.ccj._dch
    field_7117: Int32Array
};
// 822 obf: d.ccj._dcl
const field_7152 = {
    // 822 obf: d.ccj._dch
    field_7117: Uint32Array
};

// 822 obf: d.ccj.f
// 822 obf: d.ccj
export class BufferHeap {
    private constructor() {}

    // 822 obf: d.ccj._dcf
    static readonly field_7116: { field_7117: unknown } = field_7150;

    // 822 obf: d.ccj._dcj
    static readonly field_7118: { field_7117: unknown } = field_7151;

    // 822 obf: d.ccj._dcl
    static readonly field_7119: { field_7117: unknown } = field_7152;

    // 822 obf: d.ccj._dcm
    static FLOAT32_MIN: number = -3.4 * Math.pow(10, 38);

    // 822 obf: d.ccj._dco
    static FLOAT32_MAX: number = 3.4 * Math.pow(10, 38);

    // 822 obf: d.ccj._dcq
    static readonly INT32_MAX: number = 0x7fffffff;

    // 822 obf: d.ccj._dcr
    static readonly INT32_MIN: number = -0x80000000;

    // 822 obf: d.ccj._dcs
    static readonly UINT32_MAX: number = 0xffffffff;

    // 822 obf: d.ccj._dcu
    static readonly UINT32_MIN: number = 0;

    // 822 obf: d.ccj._dcw
    static readonly BOOLEAN_TRUE: number = 1;

    // 822 obf: d.ccj.BOOLEAN_FALSE
    static BOOLEAN_FALSE: unknown;

    // 822 obf: d.ccj._dcy
    static field_7120: ArrayBuffer | undefined;

    // 822 obf: d.ccj._dcz
    static field_7121: Float32Array | undefined;

    // 822 obf: d.ccj._dda
    static field_7122: Int32Array | undefined;

    // 822 obf: d.ccj._ddb
    static field_7123: Uint32Array | undefined;

    // 822 obf: d.ccj._bg
    static init: (arg0: number) => void;

    // 822 obf: d.ccj._ddh
    static method_5436: (arg0: number) => { field_7115: number };

    // 822 obf: d.ccj._ddr
    static destruct: (arg0: {
        // 822 obf: d._ji
        poolSize: boolean;
    }) => void;

    // 822 obf: d.ccj._dds
    static method_5437: (
        arg0: { field_7115: number; field_7124: number; type: unknown; field_7120: Float32Array | Int32Array | Uint32Array | undefined }[],
        arg1?: {
            // 822 obf: d._dee
            field_7114: number;
        }
    ) => number;

    // 822 obf: d.ccj._ddu
    static method_5438: (
        arg0: { field_7124: number; field_7120: unknown[]; field_7115: number; field_7125: unknown }[],
        arg1: {
            // 822 obf: d._ddl
            field_7115: number;
        }
    ) => void;

    // 822 obf: d.ccj._ddy
    static method_5439: (
        arg0: {
            field_7126: number;
            field_7127: number;
            field_7128: number;
            type: unknown;
            field_7120: Float32Array | Int32Array | Uint32Array | undefined;
        }[]
    ) => void;

    // 822 obf: d.ccj._deg
    static method_5440: (arg0: number, arg1: { field_7124: number; field_7115: number }[]) => { field_7115: number };

    // 822 obf: d.ccj._dej
    static method_5441: (
        arg0: { field_7124: number; field_7120: unknown[]; field_7115: number; field_7125: unknown }[],
        arg1: {
            // 822 obf: d._ddl
            field_7115: number;
        }
    ) => void;
}

BufferHeap.BOOLEAN_FALSE;
// 822 obf: d.ccj.d
const field_7153 = 16777216;
// 822 obf: d.ccj.i
const field_7154 = new Uint32Array([32, 64, 128, 256, 1024, 4096, 16384, 65536, 1048576, field_7153]);
// 822 obf: d.ccj.e
const field_7155 = 524288;
// 822 obf: d.ccj.k
let field_7156: number;
// 822 obf: d.ccj._dcy
let field_7157: ArrayBuffer | undefined = (BufferHeap.field_7120 = undefined);
// 822 obf: d.ccj.j
let field_7158 = 0;
// 822 obf: d.ccj._dcz
let field_7159: Float32Array | undefined = (BufferHeap.field_7121 = undefined);
// 822 obf: d.ccj._dda
let field_7160: Int32Array | undefined = (BufferHeap.field_7122 = undefined);
// 822 obf: d.ccj._ddb
let field_7161: Uint32Array | undefined = (BufferHeap.field_7123 = undefined);
// 822 obf: d.ccj.g
const field_7162 = new Array<{
    field_7129: number;
    field_7130: { field_7131: number; field_7115: number; poolSize: boolean }[];
    field_7132: number;
}>(field_7154.length);

// 822 obf: d.ccj._bg
BufferHeap.init = (arg0: number): void => {
    field_7156 = arg0;
    field_7157 = BufferHeap.field_7120 = new ArrayBuffer(field_7156);
    field_7159 = BufferHeap.field_7121 = new Float32Array(field_7157);
    field_7160 = BufferHeap.field_7122 = new Int32Array(field_7157);
    field_7161 = BufferHeap.field_7123 = new Uint32Array(field_7157);
    for (let var1 = 0; var1 < field_7154.length; var1++) {
        let var2 = field_7155 / field_7154[var1];
        if (var2 < 1) {
            var2 = 1;
        }
        field_7162[var1] = {
            field_7129: field_7154[var1],
            field_7130: new Array<{ field_7131: number; field_7115: number; poolSize: boolean }>(var2),
            field_7132: 0
        };
    }
    const var3 = new Float32Array(2);
    var3[0] = BufferHeap.FLOAT32_MIN;
    var3[1] = BufferHeap.FLOAT32_MAX;
    BufferHeap.FLOAT32_MIN = var3[0];
    BufferHeap.FLOAT32_MAX = var3[1];
};

// 822 obf: d.ccj._ddh
BufferHeap.method_5436 = (arg0: number) => {
    if (arg0 > field_7153) {
        throw new Error('892 ' + arg0);
    }
    if (arg0 + field_7158 > field_7156) {
        throw new Error('893 ');
    }
    let var1 = 0;
    let var2 = field_7154[var1];
    while (var2 < arg0) {
        var2 = field_7154[++var1];
    }
    const var3 = field_7162[var1];
    if (var3.field_7132 === var3.field_7130.length) {
        let var4 = field_7155 / var2;
        if (var4 < 1) {
            var4 = 1;
        }
        var3.field_7130 = (
            var3.field_7130.concat as ((arg0: unknown[]) => { field_7131: number; field_7115: number; poolSize: boolean }[]) &
                typeof var3.field_7130.concat
        )(new Array<unknown>(var4));
    }
    const var5 = (var3.field_7130[var3.field_7132++] = {
        field_7131: var2,
        field_7115: field_7158 / 4,
        poolSize: true
    });
    field_7158 += var2;
    return var5;
};
// 822 obf: d.ccj.h
const method_5448 = BufferHeap.method_5436;

// 822 obf: d.ccj._ddr
BufferHeap.destruct = (arg0: {
    // 822 obf: d._ji
    poolSize: boolean;
}): void => {
    arg0.poolSize = false;
};

// 822 obf: d.ccj._dds
BufferHeap.method_5437 = (
    arg0: { field_7115: number; field_7124: number; type: unknown; field_7120: Float32Array | Int32Array | Uint32Array | undefined }[],
    arg1?: {
        // 822 obf: d._dee
        field_7114: number;
    }
): number => {
    let var1 = 0;
    if (arg1 !== undefined) {
        var1 += 4;
        var1 += arg1.field_7114 * 8;
    }
    let var2 = var1;
    for (const var3 in arg0) {
        const var4 = arg0[var3];
        var4.field_7115 = var2 / 4;
        if (var4.field_7124 === undefined) {
            var2 += 4;
        } else {
            var2 += var4.field_7124 * 4;
        }
        if (var4.type === field_7150) {
            var4.field_7120 = field_7159;
        } else if (var4.type === field_7151) {
            var4.field_7120 = field_7160;
        } else if (var4.type === field_7152) {
            var4.field_7120 = field_7161;
        }
    }
    return var2;
};

// 822 obf: d.ccj._ddu
BufferHeap.method_5438 = (
    arg0: { field_7124: number; field_7120: unknown[]; field_7115: number; field_7125: unknown }[],
    arg1: {
        // 822 obf: d._ddl
        field_7115: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_7124 === undefined) {
            var2.field_7120[arg1.field_7115 + var2.field_7115] = var2.field_7125;
        } else {
            for (let var3 = 0; var3 < var2.field_7124; var3++) {
                var2.field_7120[arg1.field_7115 + var2.field_7115 + var3] = var2.field_7125;
            }
        }
    }
};

// 822 obf: d.ccj._ddy
BufferHeap.method_5439 = (
    arg0: {
        field_7126: number;
        field_7127: number;
        field_7128: number;
        type: unknown;
        field_7120: Float32Array | Int32Array | Uint32Array | undefined;
    }[]
): void => {
    let var1 = 0;
    for (const var2 in arg0) {
        const var3 = arg0[var2];
        var3.field_7126 = var1++;
        var3.field_7127 = 1 + 2 * var3.field_7126;
        var3.field_7128 = 1 + 2 * var3.field_7126 + 1;
        if (var3.type === field_7150) {
            var3.field_7120 = field_7159;
        } else if (var3.type === field_7151) {
            var3.field_7120 = field_7160;
        } else if (var3.type === field_7152) {
            var3.field_7120 = field_7161;
        }
    }
    (arg0 as typeof arg0 & { field_7114: number }).field_7114 = var1;
};

// 822 obf: d.ccj._deg
BufferHeap.method_5440 = (arg0: number, arg1: { field_7124: number; field_7115: number }[]) => {
    let var1: string;

    let var2 = arg0;
    for (var1 in arg1) {
        const var3: {
            // 822 obf: d._dei
            field_7124: number;
            // 822 obf: d._ddl
            field_7115: number;
        } = arg1[var1];
        if (var3.field_7124 !== undefined) {
            var3.field_7115 = var2 / 4;
            var2 += var3.field_7124 * 4;
        }
    }
    const var4 = method_5448(var2);
    field_7161![var4.field_7115] = (arg1 as typeof arg1 & { field_7114: number }).field_7114;
    let var5 = 0;
    for (var1 in arg1) {
        const var6: {
            // 822 obf: d._dei
            field_7124: number;
            // 822 obf: d._ddl
            field_7115: number;
        } = arg1[var1];
        if (var6.field_7124 !== undefined) {
            field_7161![var4.field_7115 + 1 + var5 * 2] = var6.field_7115;
            field_7161![var4.field_7115 + 1 + var5 * 2 + 1] = var6.field_7124;
            var5++;
        }
    }
    return var4;
};

// 822 obf: d.ccj._dej
BufferHeap.method_5441 = (
    arg0: { field_7124: number; field_7120: unknown[]; field_7115: number; field_7125: unknown }[],
    arg1: {
        // 822 obf: d._ddl
        field_7115: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_7124 !== undefined) {
            for (let var3 = 0; var3 < var2.field_7124; var3++) {
                var2.field_7120[arg1.field_7115 + var2.field_7115 + var3] = var2.field_7125;
            }
        }
    }
};
