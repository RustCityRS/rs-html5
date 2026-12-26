// 780 obf: d.ccj.p
const field_6784 = false;
// 780 obf: d.ccj._dcf
const field_6785 = {
    // 780 obf: d.ccj._dch
    field_6752: Float32Array
};
// 780 obf: d.ccj._dcj
const field_6786 = {
    // 780 obf: d.ccj._dch
    field_6752: Int32Array
};
// 780 obf: d.ccj._dcl
const field_6787 = {
    // 780 obf: d.ccj._dch
    field_6752: Uint32Array
};

// 780 obf: d.ccj.f
// 780 obf: d.ccj
export class BufferHeap {
    private constructor() {}

    // 780 obf: d.ccj._dcf
    static readonly field_6751: { field_6752: unknown } = field_6785;

    // 780 obf: d.ccj._dcj
    static readonly field_6753: { field_6752: unknown } = field_6786;

    // 780 obf: d.ccj._dcl
    static readonly field_6754: { field_6752: unknown } = field_6787;

    // 780 obf: d.ccj._dcm
    static FLOAT32_MIN: number = -3.4 * Math.pow(10, 38);

    // 780 obf: d.ccj._dco
    static FLOAT32_MAX: number = 3.4 * Math.pow(10, 38);

    // 780 obf: d.ccj._dcq
    static readonly INT32_MAX: number = 0x7fffffff;

    // 780 obf: d.ccj._dcr
    static readonly INT32_MIN: number = -0x80000000;

    // 780 obf: d.ccj._dcs
    static readonly UINT32_MAX: number = 0xffffffff;

    // 780 obf: d.ccj._dcu
    static readonly UINT32_MIN: number = 0;

    // 780 obf: d.ccj._dcw
    static readonly BOOLEAN_TRUE: number = 1;

    // 780 obf: d.ccj.BOOLEAN_FALSE
    static BOOLEAN_FALSE: unknown;

    // 780 obf: d.ccj._dcy
    static field_6755: ArrayBuffer | undefined;

    // 780 obf: d.ccj._dcz
    static field_6756: Float32Array | undefined;

    // 780 obf: d.ccj._dda
    static field_6757: Int32Array | undefined;

    // 780 obf: d.ccj._ddb
    static field_6758: Uint32Array | undefined;

    // 780 obf: d.ccj._bg
    static init: (arg0: number) => void;

    // 780 obf: d.ccj._ddh
    static method_5171: (arg0: number) => { field_6750: number };

    // 780 obf: d.ccj._ddr
    static destruct: (arg0: {
        // 780 obf: d._ji
        poolSize: boolean;
    }) => void;

    // 780 obf: d.ccj._dds
    static method_5172: (
        arg0: { field_6750: number; field_6759: number; type: unknown; field_6755: Float32Array | Int32Array | Uint32Array | undefined }[],
        arg1?: {
            // 780 obf: d._dee
            field_6749: number;
        }
    ) => number;

    // 780 obf: d.ccj._ddu
    static method_5173: (
        arg0: { field_6759: number; field_6755: unknown[]; field_6750: number; field_6760: unknown }[],
        arg1: {
            // 780 obf: d._ddl
            field_6750: number;
        }
    ) => void;

    // 780 obf: d.ccj._ddy
    static method_5174: (
        arg0: {
            field_6761: number;
            field_6762: number;
            field_6763: number;
            type: unknown;
            field_6755: Float32Array | Int32Array | Uint32Array | undefined;
        }[]
    ) => void;

    // 780 obf: d.ccj._deg
    static method_5175: (arg0: number, arg1: { field_6759: number; field_6750: number }[]) => { field_6750: number };

    // 780 obf: d.ccj._dej
    static method_5176: (
        arg0: { field_6759: number; field_6755: unknown[]; field_6750: number; field_6760: unknown }[],
        arg1: {
            // 780 obf: d._ddl
            field_6750: number;
        }
    ) => void;
}

BufferHeap.BOOLEAN_FALSE;
// 780 obf: d.ccj.d
const field_6788 = 16777216;
// 780 obf: d.ccj.i
const field_6789 = new Uint32Array([32, 64, 128, 256, 1024, 4096, 16384, 65536, 1048576, field_6788]);
// 780 obf: d.ccj.e
const field_6790 = 524288;
// 780 obf: d.ccj.k
let field_6791: number;
// 780 obf: d.ccj._dcy
let field_6792: ArrayBuffer | undefined = (BufferHeap.field_6755 = undefined);
// 780 obf: d.ccj.j
let field_6793 = 0;
// 780 obf: d.ccj._dcz
let field_6794: Float32Array | undefined = (BufferHeap.field_6756 = undefined);
// 780 obf: d.ccj._dda
let field_6795: Int32Array | undefined = (BufferHeap.field_6757 = undefined);
// 780 obf: d.ccj._ddb
let field_6796: Uint32Array | undefined = (BufferHeap.field_6758 = undefined);
// 780 obf: d.ccj.g
const field_6797 = new Array<{
    field_6764: number;
    field_6765: { field_6766: number; field_6750: number; poolSize: boolean }[];
    field_6767: number;
}>(field_6789.length);

// 780 obf: d.ccj._bg
BufferHeap.init = (arg0: number): void => {
    field_6791 = arg0;
    field_6792 = BufferHeap.field_6755 = new ArrayBuffer(field_6791);
    field_6794 = BufferHeap.field_6756 = new Float32Array(field_6792);
    field_6795 = BufferHeap.field_6757 = new Int32Array(field_6792);
    field_6796 = BufferHeap.field_6758 = new Uint32Array(field_6792);
    for (let var1 = 0; var1 < field_6789.length; var1++) {
        let var2 = field_6790 / field_6789[var1];
        if (var2 < 1) {
            var2 = 1;
        }
        field_6797[var1] = {
            field_6764: field_6789[var1],
            field_6765: new Array<{ field_6766: number; field_6750: number; poolSize: boolean }>(var2),
            field_6767: 0
        };
    }
    const var3 = new Float32Array(2);
    var3[0] = BufferHeap.FLOAT32_MIN;
    var3[1] = BufferHeap.FLOAT32_MAX;
    BufferHeap.FLOAT32_MIN = var3[0];
    BufferHeap.FLOAT32_MAX = var3[1];
};

// 780 obf: d.ccj._ddh
BufferHeap.method_5171 = (arg0: number) => {
    if (arg0 > field_6788) {
        throw new Error('892 ' + arg0);
    }
    if (arg0 + field_6793 > field_6791) {
        throw new Error('893 ');
    }
    let var1 = 0;
    let var2 = field_6789[var1];
    while (var2 < arg0) {
        var2 = field_6789[++var1];
    }
    const var3 = field_6797[var1];
    if (var3.field_6767 === var3.field_6765.length) {
        let var4 = field_6790 / var2;
        if (var4 < 1) {
            var4 = 1;
        }
        var3.field_6765 = (
            var3.field_6765.concat as ((arg0: unknown[]) => { field_6766: number; field_6750: number; poolSize: boolean }[]) &
                typeof var3.field_6765.concat
        )(new Array<unknown>(var4));
    }
    const var5 = (var3.field_6765[var3.field_6767++] = {
        field_6766: var2,
        field_6750: field_6793 / 4,
        poolSize: true
    });
    field_6793 += var2;
    return var5;
};
// 780 obf: d.ccj.h
const method_5183 = BufferHeap.method_5171;

// 780 obf: d.ccj._ddr
BufferHeap.destruct = (arg0: {
    // 780 obf: d._ji
    poolSize: boolean;
}): void => {
    arg0.poolSize = false;
};

// 780 obf: d.ccj._dds
BufferHeap.method_5172 = (
    arg0: { field_6750: number; field_6759: number; type: unknown; field_6755: Float32Array | Int32Array | Uint32Array | undefined }[],
    arg1?: {
        // 780 obf: d._dee
        field_6749: number;
    }
): number => {
    let var1 = 0;
    if (arg1 !== undefined) {
        var1 += 4;
        var1 += arg1.field_6749 * 8;
    }
    let var2 = var1;
    for (const var3 in arg0) {
        const var4 = arg0[var3];
        var4.field_6750 = var2 / 4;
        if (var4.field_6759 === undefined) {
            var2 += 4;
        } else {
            var2 += var4.field_6759 * 4;
        }
        if (var4.type === field_6785) {
            var4.field_6755 = field_6794;
        } else if (var4.type === field_6786) {
            var4.field_6755 = field_6795;
        } else if (var4.type === field_6787) {
            var4.field_6755 = field_6796;
        }
    }
    return var2;
};

// 780 obf: d.ccj._ddu
BufferHeap.method_5173 = (
    arg0: { field_6759: number; field_6755: unknown[]; field_6750: number; field_6760: unknown }[],
    arg1: {
        // 780 obf: d._ddl
        field_6750: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_6759 === undefined) {
            var2.field_6755[arg1.field_6750 + var2.field_6750] = var2.field_6760;
        } else {
            for (let var3 = 0; var3 < var2.field_6759; var3++) {
                var2.field_6755[arg1.field_6750 + var2.field_6750 + var3] = var2.field_6760;
            }
        }
    }
};

// 780 obf: d.ccj._ddy
BufferHeap.method_5174 = (
    arg0: {
        field_6761: number;
        field_6762: number;
        field_6763: number;
        type: unknown;
        field_6755: Float32Array | Int32Array | Uint32Array | undefined;
    }[]
): void => {
    let var1 = 0;
    for (const var2 in arg0) {
        const var3 = arg0[var2];
        var3.field_6761 = var1++;
        var3.field_6762 = 1 + 2 * var3.field_6761;
        var3.field_6763 = 1 + 2 * var3.field_6761 + 1;
        if (var3.type === field_6785) {
            var3.field_6755 = field_6794;
        } else if (var3.type === field_6786) {
            var3.field_6755 = field_6795;
        } else if (var3.type === field_6787) {
            var3.field_6755 = field_6796;
        }
    }
    (arg0 as typeof arg0 & { field_6749: number }).field_6749 = var1;
};

// 780 obf: d.ccj._deg
BufferHeap.method_5175 = (arg0: number, arg1: { field_6759: number; field_6750: number }[]) => {
    let var1: string;

    let var2 = arg0;
    for (var1 in arg1) {
        const var3: {
            // 780 obf: d._dei
            field_6759: number;
            // 780 obf: d._ddl
            field_6750: number;
        } = arg1[var1];
        if (var3.field_6759 !== undefined) {
            var3.field_6750 = var2 / 4;
            var2 += var3.field_6759 * 4;
        }
    }
    const var4 = method_5183(var2);
    field_6796![var4.field_6750] = (arg1 as typeof arg1 & { field_6749: number }).field_6749;
    let var5 = 0;
    for (var1 in arg1) {
        const var6: {
            // 780 obf: d._dei
            field_6759: number;
            // 780 obf: d._ddl
            field_6750: number;
        } = arg1[var1];
        if (var6.field_6759 !== undefined) {
            field_6796![var4.field_6750 + 1 + var5 * 2] = var6.field_6750;
            field_6796![var4.field_6750 + 1 + var5 * 2 + 1] = var6.field_6759;
            var5++;
        }
    }
    return var4;
};

// 780 obf: d.ccj._dej
BufferHeap.method_5176 = (
    arg0: { field_6759: number; field_6755: unknown[]; field_6750: number; field_6760: unknown }[],
    arg1: {
        // 780 obf: d._ddl
        field_6750: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_6759 !== undefined) {
            for (let var3 = 0; var3 < var2.field_6759; var3++) {
                var2.field_6755[arg1.field_6750 + var2.field_6750 + var3] = var2.field_6760;
            }
        }
    }
};
