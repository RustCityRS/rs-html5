// 783 obf: g.elo.q
const field_8908 = false;
// 783 obf: g.elo._dcf
const field_8909 = {
    // 783 obf: g.elo._dch
    field_8169: Float32Array
};
// 783 obf: g.elo._dcj
const field_8910 = {
    // 783 obf: g.elo._dch
    field_8169: Int32Array
};
// 783 obf: g.elo._dcl
const field_8911 = {
    // 783 obf: g.elo._dch
    field_8169: Uint32Array
};

// 783 obf: g.elo.g
// 783 obf: g.elo
export class BufferHeap {
    private constructor() {}

    // 783 obf: g.elo._dcf
    static readonly field_8168: { field_8169: unknown } = field_8909;

    // 783 obf: g.elo._dcj
    static readonly field_8170: { field_8169: unknown } = field_8910;

    // 783 obf: g.elo._dcl
    static readonly field_8171: { field_8169: unknown } = field_8911;

    // 783 obf: g.elo._dcm
    static FLOAT32_MIN: number = -3.4 * Math.pow(10, 38);

    // 783 obf: g.elo._dco
    static FLOAT32_MAX: number = 3.4 * Math.pow(10, 38);

    // 783 obf: g.elo._dcq
    static readonly INT32_MAX: number = 0x7fffffff;

    // 783 obf: g.elo._dcr
    static readonly INT32_MIN: number = -0x80000000;

    // 783 obf: g.elo._dcs
    static readonly UINT32_MAX: number = 0xffffffff;

    // 783 obf: g.elo._dcu
    static readonly UINT32_MIN: number = 0;

    // 783 obf: g.elo._dcw
    static readonly BOOLEAN_TRUE: number = 1;

    // 783 obf: g.elo.BOOLEAN_FALSE
    static BOOLEAN_FALSE: unknown;

    // 783 obf: g.elo._dcy
    static field_8172: ArrayBuffer | undefined;

    // 783 obf: g.elo._dcz
    static field_8173: Float32Array | undefined;

    // 783 obf: g.elo._dda
    static field_8174: Int32Array | undefined;

    // 783 obf: g.elo._ddb
    static field_8175: Uint32Array | undefined;

    // 783 obf: g.elo._bg
    static init: (arg0: number) => void;

    // 783 obf: g.elo._ddh
    static method_6171: (arg0: number) => { field_8167: number };

    // 783 obf: g.elo._ddr
    static destruct: (arg0: {
        // 783 obf: g._ji
        poolSize: boolean;
    }) => void;

    // 783 obf: g.elo._dds
    static method_6172: (
        arg0: { field_8167: number; field_8176: number; type: unknown; field_8172: Float32Array | Int32Array | Uint32Array | undefined }[],
        arg1?: {
            // 783 obf: g._dee
            field_8166: number;
        }
    ) => number;

    // 783 obf: g.elo._ddu
    static method_6173: (
        arg0: { field_8176: number; field_8172: unknown[]; field_8167: number; field_8177: unknown }[],
        arg1: {
            // 783 obf: g._ddl
            field_8167: number;
        }
    ) => void;

    // 783 obf: g.elo._ddy
    static method_6174: (
        arg0: {
            field_8178: number;
            field_8179: number;
            field_8180: number;
            type: unknown;
            field_8172: Float32Array | Int32Array | Uint32Array | undefined;
        }[]
    ) => void;

    // 783 obf: g.elo._deg
    static method_6175: (arg0: number, arg1: { field_8176: number; field_8167: number }[]) => { field_8167: number };

    // 783 obf: g.elo._dej
    static method_6176: (
        arg0: { field_8176: number; field_8172: unknown[]; field_8167: number; field_8177: unknown }[],
        arg1: {
            // 783 obf: g._ddl
            field_8167: number;
        }
    ) => void;
}

BufferHeap.BOOLEAN_FALSE;
// 783 obf: g.elo.d
const field_8912 = 16777216;
// 783 obf: g.elo.j
const field_8913 = new Uint32Array([32, 64, 128, 256, 1024, 4096, 16384, 65536, 1048576, field_8912]);
// 783 obf: g.elo.e
const field_8914 = 524288;
// 783 obf: g.elo.l
let field_8915: number;
// 783 obf: g.elo._dcy
let field_8916: ArrayBuffer | undefined = (BufferHeap.field_8172 = undefined);
// 783 obf: g.elo.k
let field_8917 = 0;
// 783 obf: g.elo._dcz
let field_8918: Float32Array | undefined = (BufferHeap.field_8173 = undefined);
// 783 obf: g.elo._dda
let field_8919: Int32Array | undefined = (BufferHeap.field_8174 = undefined);
// 783 obf: g.elo._ddb
let field_8920: Uint32Array | undefined = (BufferHeap.field_8175 = undefined);
// 783 obf: g.elo.h
const field_8921 = new Array<{
    field_8181: number;
    field_8182: { field_8183: number; field_8167: number; poolSize: boolean }[];
    field_8184: number;
}>(field_8913.length);

// 783 obf: g.elo._bg
BufferHeap.init = (arg0: number): void => {
    field_8915 = arg0;
    field_8916 = BufferHeap.field_8172 = new ArrayBuffer(field_8915);
    field_8918 = BufferHeap.field_8173 = new Float32Array(field_8916);
    field_8919 = BufferHeap.field_8174 = new Int32Array(field_8916);
    field_8920 = BufferHeap.field_8175 = new Uint32Array(field_8916);
    for (let var1 = 0; var1 < field_8913.length; var1++) {
        let var2 = field_8914 / field_8913[var1];
        if (var2 < 1) {
            var2 = 1;
        }
        field_8921[var1] = {
            field_8181: field_8913[var1],
            field_8182: new Array<{ field_8183: number; field_8167: number; poolSize: boolean }>(var2),
            field_8184: 0
        };
    }
    const var3 = new Float32Array(2);
    var3[0] = BufferHeap.FLOAT32_MIN;
    var3[1] = BufferHeap.FLOAT32_MAX;
    BufferHeap.FLOAT32_MIN = var3[0];
    BufferHeap.FLOAT32_MAX = var3[1];
};

// 783 obf: g.elo._ddh
BufferHeap.method_6171 = (arg0: number) => {
    if (arg0 > field_8912) {
        throw new Error('2340 ' + arg0);
    }
    if (arg0 + field_8917 > field_8915) {
        throw new Error('2341 ');
    }
    let var1 = 0;
    let var2 = field_8913[var1];
    while (var2 < arg0) {
        var2 = field_8913[++var1];
    }
    const var3 = field_8921[var1];
    if (var3.field_8184 === var3.field_8182.length) {
        let var4 = field_8914 / var2;
        if (var4 < 1) {
            var4 = 1;
        }
        var3.field_8182 = (
            var3.field_8182.concat as ((arg0: unknown[]) => { field_8183: number; field_8167: number; poolSize: boolean }[]) &
                typeof var3.field_8182.concat
        )(new Array<unknown>(var4));
    }
    const var5 = (var3.field_8182[var3.field_8184++] = {
        field_8183: var2,
        field_8167: field_8917 / 4,
        poolSize: true
    });
    field_8917 += var2;
    return var5;
};
// 783 obf: g.elo.i
const method_6784 = BufferHeap.method_6171;

// 783 obf: g.elo._ddr
BufferHeap.destruct = (arg0: {
    // 783 obf: g._ji
    poolSize: boolean;
}): void => {
    arg0.poolSize = false;
};

// 783 obf: g.elo._dds
BufferHeap.method_6172 = (
    arg0: { field_8167: number; field_8176: number; type: unknown; field_8172: Float32Array | Int32Array | Uint32Array | undefined }[],
    arg1?: {
        // 783 obf: g._dee
        field_8166: number;
    }
): number => {
    let var1 = 0;
    if (arg1 !== undefined) {
        var1 += 4;
        var1 += arg1.field_8166 * 8;
    }
    let var2 = var1;
    for (const var3 in arg0) {
        const var4 = arg0[var3];
        var4.field_8167 = var2 / 4;
        if (var4.field_8176 === undefined) {
            var2 += 4;
        } else {
            var2 += var4.field_8176 * 4;
        }
        if (var4.type === field_8909) {
            var4.field_8172 = field_8918;
        } else if (var4.type === field_8910) {
            var4.field_8172 = field_8919;
        } else if (var4.type === field_8911) {
            var4.field_8172 = field_8920;
        }
    }
    return var2;
};

// 783 obf: g.elo._ddu
BufferHeap.method_6173 = (
    arg0: { field_8176: number; field_8172: unknown[]; field_8167: number; field_8177: unknown }[],
    arg1: {
        // 783 obf: g._ddl
        field_8167: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_8176 === undefined) {
            var2.field_8172[arg1.field_8167 + var2.field_8167] = var2.field_8177;
        } else {
            for (let var3 = 0; var3 < var2.field_8176; var3++) {
                var2.field_8172[arg1.field_8167 + var2.field_8167 + var3] = var2.field_8177;
            }
        }
    }
};

// 783 obf: g.elo._ddy
BufferHeap.method_6174 = (
    arg0: {
        field_8178: number;
        field_8179: number;
        field_8180: number;
        type: unknown;
        field_8172: Float32Array | Int32Array | Uint32Array | undefined;
    }[]
): void => {
    let var1 = 0;
    for (const var2 in arg0) {
        const var3 = arg0[var2];
        var3.field_8178 = var1++;
        var3.field_8179 = 1 + 2 * var3.field_8178;
        var3.field_8180 = 1 + 2 * var3.field_8178 + 1;
        if (var3.type === field_8909) {
            var3.field_8172 = field_8918;
        } else if (var3.type === field_8910) {
            var3.field_8172 = field_8919;
        } else if (var3.type === field_8911) {
            var3.field_8172 = field_8920;
        }
    }
    (arg0 as typeof arg0 & { field_8166: number }).field_8166 = var1;
};

// 783 obf: g.elo._deg
BufferHeap.method_6175 = (arg0: number, arg1: { field_8176: number; field_8167: number }[]) => {
    let var1: string;

    let var2 = arg0;
    for (var1 in arg1) {
        const var3: {
            // 783 obf: g._dei
            field_8176: number;
            // 783 obf: g._ddl
            field_8167: number;
        } = arg1[var1];
        if (var3.field_8176 !== undefined) {
            var3.field_8167 = var2 / 4;
            var2 += var3.field_8176 * 4;
        }
    }
    const var4 = method_6784(var2);
    field_8920![var4.field_8167] = (arg1 as typeof arg1 & { field_8166: number }).field_8166;
    let var5 = 0;
    for (var1 in arg1) {
        const var6: {
            // 783 obf: g._dei
            field_8176: number;
            // 783 obf: g._ddl
            field_8167: number;
        } = arg1[var1];
        if (var6.field_8176 !== undefined) {
            field_8920![var4.field_8167 + 1 + var5 * 2] = var6.field_8167;
            field_8920![var4.field_8167 + 1 + var5 * 2 + 1] = var6.field_8176;
            var5++;
        }
    }
    return var4;
};

// 783 obf: g.elo._dej
BufferHeap.method_6176 = (
    arg0: { field_8176: number; field_8172: unknown[]; field_8167: number; field_8177: unknown }[],
    arg1: {
        // 783 obf: g._ddl
        field_8167: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_8176 !== undefined) {
            for (let var3 = 0; var3 < var2.field_8176; var3++) {
                var2.field_8172[arg1.field_8167 + var2.field_8167 + var3] = var2.field_8177;
            }
        }
    }
};
