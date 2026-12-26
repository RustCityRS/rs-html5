// 780 obf: g.elo.q
const field_8879 = false;
// 780 obf: g.elo._dcf
const field_8880 = {
    // 780 obf: g.elo._dch
    field_8141: Float32Array
};
// 780 obf: g.elo._dcj
const field_8881 = {
    // 780 obf: g.elo._dch
    field_8141: Int32Array
};
// 780 obf: g.elo._dcl
const field_8882 = {
    // 780 obf: g.elo._dch
    field_8141: Uint32Array
};

// 780 obf: g.elo.g
// 780 obf: g.elo
export class BufferHeap {
    private constructor() {}

    // 780 obf: g.elo._dcf
    static readonly field_8140: { field_8141: unknown } = field_8880;

    // 780 obf: g.elo._dcj
    static readonly field_8142: { field_8141: unknown } = field_8881;

    // 780 obf: g.elo._dcl
    static readonly field_8143: { field_8141: unknown } = field_8882;

    // 780 obf: g.elo._dcm
    static FLOAT32_MIN: number = -3.4 * Math.pow(10, 38);

    // 780 obf: g.elo._dco
    static FLOAT32_MAX: number = 3.4 * Math.pow(10, 38);

    // 780 obf: g.elo._dcq
    static readonly INT32_MAX: number = 0x7fffffff;

    // 780 obf: g.elo._dcr
    static readonly INT32_MIN: number = -0x80000000;

    // 780 obf: g.elo._dcs
    static readonly UINT32_MAX: number = 0xffffffff;

    // 780 obf: g.elo._dcu
    static readonly UINT32_MIN: number = 0;

    // 780 obf: g.elo._dcw
    static readonly BOOLEAN_TRUE: number = 1;

    // 780 obf: g.elo.BOOLEAN_FALSE
    static BOOLEAN_FALSE: unknown;

    // 780 obf: g.elo._dcy
    static field_8144: ArrayBuffer | undefined;

    // 780 obf: g.elo._dcz
    static field_8145: Float32Array | undefined;

    // 780 obf: g.elo._dda
    static field_8146: Int32Array | undefined;

    // 780 obf: g.elo._ddb
    static field_8147: Uint32Array | undefined;

    // 780 obf: g.elo._bg
    static init: (arg0: number) => void;

    // 780 obf: g.elo._ddh
    static method_6144: (arg0: number) => { field_8139: number };

    // 780 obf: g.elo._ddr
    static destruct: (arg0: {
        // 780 obf: g._ji
        poolSize: boolean;
    }) => void;

    // 780 obf: g.elo._dds
    static method_6145: (
        arg0: { field_8139: number; field_8148: number; type: unknown; field_8144: Float32Array | Int32Array | Uint32Array | undefined }[],
        arg1?: {
            // 780 obf: g._dee
            field_8138: number;
        }
    ) => number;

    // 780 obf: g.elo._ddu
    static method_6146: (
        arg0: { field_8148: number; field_8144: unknown[]; field_8139: number; field_8149: unknown }[],
        arg1: {
            // 780 obf: g._ddl
            field_8139: number;
        }
    ) => void;

    // 780 obf: g.elo._ddy
    static method_6147: (
        arg0: {
            field_8150: number;
            field_8151: number;
            field_8152: number;
            type: unknown;
            field_8144: Float32Array | Int32Array | Uint32Array | undefined;
        }[]
    ) => void;

    // 780 obf: g.elo._deg
    static method_6148: (arg0: number, arg1: { field_8148: number; field_8139: number }[]) => { field_8139: number };

    // 780 obf: g.elo._dej
    static method_6149: (
        arg0: { field_8148: number; field_8144: unknown[]; field_8139: number; field_8149: unknown }[],
        arg1: {
            // 780 obf: g._ddl
            field_8139: number;
        }
    ) => void;
}

BufferHeap.BOOLEAN_FALSE;
// 780 obf: g.elo.d
const field_8883 = 16777216;
// 780 obf: g.elo.j
const field_8884 = new Uint32Array([32, 64, 128, 256, 1024, 4096, 16384, 65536, 1048576, field_8883]);
// 780 obf: g.elo.e
const field_8885 = 524288;
// 780 obf: g.elo.l
let field_8886: number;
// 780 obf: g.elo._dcy
let field_8887: ArrayBuffer | undefined = (BufferHeap.field_8144 = undefined);
// 780 obf: g.elo.k
let field_8888 = 0;
// 780 obf: g.elo._dcz
let field_8889: Float32Array | undefined = (BufferHeap.field_8145 = undefined);
// 780 obf: g.elo._dda
let field_8890: Int32Array | undefined = (BufferHeap.field_8146 = undefined);
// 780 obf: g.elo._ddb
let field_8891: Uint32Array | undefined = (BufferHeap.field_8147 = undefined);
// 780 obf: g.elo.h
const field_8892 = new Array<{
    field_8153: number;
    field_8154: { field_8155: number; field_8139: number; poolSize: boolean }[];
    field_8156: number;
}>(field_8884.length);

// 780 obf: g.elo._bg
BufferHeap.init = (arg0: number): void => {
    field_8886 = arg0;
    field_8887 = BufferHeap.field_8144 = new ArrayBuffer(field_8886);
    field_8889 = BufferHeap.field_8145 = new Float32Array(field_8887);
    field_8890 = BufferHeap.field_8146 = new Int32Array(field_8887);
    field_8891 = BufferHeap.field_8147 = new Uint32Array(field_8887);
    for (let var1 = 0; var1 < field_8884.length; var1++) {
        let var2 = field_8885 / field_8884[var1];
        if (var2 < 1) {
            var2 = 1;
        }
        field_8892[var1] = {
            field_8153: field_8884[var1],
            field_8154: new Array<{ field_8155: number; field_8139: number; poolSize: boolean }>(var2),
            field_8156: 0
        };
    }
    const var3 = new Float32Array(2);
    var3[0] = BufferHeap.FLOAT32_MIN;
    var3[1] = BufferHeap.FLOAT32_MAX;
    BufferHeap.FLOAT32_MIN = var3[0];
    BufferHeap.FLOAT32_MAX = var3[1];
};

// 780 obf: g.elo._ddh
BufferHeap.method_6144 = (arg0: number) => {
    if (arg0 > field_8883) {
        throw new Error('2340 ' + arg0);
    }
    if (arg0 + field_8888 > field_8886) {
        throw new Error('2341 ');
    }
    let var1 = 0;
    let var2 = field_8884[var1];
    while (var2 < arg0) {
        var2 = field_8884[++var1];
    }
    const var3 = field_8892[var1];
    if (var3.field_8156 === var3.field_8154.length) {
        let var4 = field_8885 / var2;
        if (var4 < 1) {
            var4 = 1;
        }
        var3.field_8154 = (
            var3.field_8154.concat as ((arg0: unknown[]) => { field_8155: number; field_8139: number; poolSize: boolean }[]) &
                typeof var3.field_8154.concat
        )(new Array<unknown>(var4));
    }
    const var5 = (var3.field_8154[var3.field_8156++] = {
        field_8155: var2,
        field_8139: field_8888 / 4,
        poolSize: true
    });
    field_8888 += var2;
    return var5;
};
// 780 obf: g.elo.i
const method_6757 = BufferHeap.method_6144;

// 780 obf: g.elo._ddr
BufferHeap.destruct = (arg0: {
    // 780 obf: g._ji
    poolSize: boolean;
}): void => {
    arg0.poolSize = false;
};

// 780 obf: g.elo._dds
BufferHeap.method_6145 = (
    arg0: { field_8139: number; field_8148: number; type: unknown; field_8144: Float32Array | Int32Array | Uint32Array | undefined }[],
    arg1?: {
        // 780 obf: g._dee
        field_8138: number;
    }
): number => {
    let var1 = 0;
    if (arg1 !== undefined) {
        var1 += 4;
        var1 += arg1.field_8138 * 8;
    }
    let var2 = var1;
    for (const var3 in arg0) {
        const var4 = arg0[var3];
        var4.field_8139 = var2 / 4;
        if (var4.field_8148 === undefined) {
            var2 += 4;
        } else {
            var2 += var4.field_8148 * 4;
        }
        if (var4.type === field_8880) {
            var4.field_8144 = field_8889;
        } else if (var4.type === field_8881) {
            var4.field_8144 = field_8890;
        } else if (var4.type === field_8882) {
            var4.field_8144 = field_8891;
        }
    }
    return var2;
};

// 780 obf: g.elo._ddu
BufferHeap.method_6146 = (
    arg0: { field_8148: number; field_8144: unknown[]; field_8139: number; field_8149: unknown }[],
    arg1: {
        // 780 obf: g._ddl
        field_8139: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_8148 === undefined) {
            var2.field_8144[arg1.field_8139 + var2.field_8139] = var2.field_8149;
        } else {
            for (let var3 = 0; var3 < var2.field_8148; var3++) {
                var2.field_8144[arg1.field_8139 + var2.field_8139 + var3] = var2.field_8149;
            }
        }
    }
};

// 780 obf: g.elo._ddy
BufferHeap.method_6147 = (
    arg0: {
        field_8150: number;
        field_8151: number;
        field_8152: number;
        type: unknown;
        field_8144: Float32Array | Int32Array | Uint32Array | undefined;
    }[]
): void => {
    let var1 = 0;
    for (const var2 in arg0) {
        const var3 = arg0[var2];
        var3.field_8150 = var1++;
        var3.field_8151 = 1 + 2 * var3.field_8150;
        var3.field_8152 = 1 + 2 * var3.field_8150 + 1;
        if (var3.type === field_8880) {
            var3.field_8144 = field_8889;
        } else if (var3.type === field_8881) {
            var3.field_8144 = field_8890;
        } else if (var3.type === field_8882) {
            var3.field_8144 = field_8891;
        }
    }
    (arg0 as typeof arg0 & { field_8138: number }).field_8138 = var1;
};

// 780 obf: g.elo._deg
BufferHeap.method_6148 = (arg0: number, arg1: { field_8148: number; field_8139: number }[]) => {
    let var1: string;

    let var2 = arg0;
    for (var1 in arg1) {
        const var3: {
            // 780 obf: g._dei
            field_8148: number;
            // 780 obf: g._ddl
            field_8139: number;
        } = arg1[var1];
        if (var3.field_8148 !== undefined) {
            var3.field_8139 = var2 / 4;
            var2 += var3.field_8148 * 4;
        }
    }
    const var4 = method_6757(var2);
    field_8891![var4.field_8139] = (arg1 as typeof arg1 & { field_8138: number }).field_8138;
    let var5 = 0;
    for (var1 in arg1) {
        const var6: {
            // 780 obf: g._dei
            field_8148: number;
            // 780 obf: g._ddl
            field_8139: number;
        } = arg1[var1];
        if (var6.field_8148 !== undefined) {
            field_8891![var4.field_8139 + 1 + var5 * 2] = var6.field_8139;
            field_8891![var4.field_8139 + 1 + var5 * 2 + 1] = var6.field_8148;
            var5++;
        }
    }
    return var4;
};

// 780 obf: g.elo._dej
BufferHeap.method_6149 = (
    arg0: { field_8148: number; field_8144: unknown[]; field_8139: number; field_8149: unknown }[],
    arg1: {
        // 780 obf: g._ddl
        field_8139: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_8148 !== undefined) {
            for (let var3 = 0; var3 < var2.field_8148; var3++) {
                var2.field_8144[arg1.field_8139 + var2.field_8139 + var3] = var2.field_8149;
            }
        }
    }
};
