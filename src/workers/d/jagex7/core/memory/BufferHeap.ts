// 783 obf: d.ccj.p
const field_6811 = false;
// 783 obf: d.ccj._dcf
const field_6812 = {
    // 783 obf: d.ccj._dch
    field_6779: Float32Array
};
// 783 obf: d.ccj._dcj
const field_6813 = {
    // 783 obf: d.ccj._dch
    field_6779: Int32Array
};
// 783 obf: d.ccj._dcl
const field_6814 = {
    // 783 obf: d.ccj._dch
    field_6779: Uint32Array
};

// 783 obf: d.ccj.f
// 783 obf: d.ccj
export class BufferHeap {
    private constructor() {}

    // 783 obf: d.ccj._dcf
    static readonly field_6778: { field_6779: unknown } = field_6812;

    // 783 obf: d.ccj._dcj
    static readonly field_6780: { field_6779: unknown } = field_6813;

    // 783 obf: d.ccj._dcl
    static readonly field_6781: { field_6779: unknown } = field_6814;

    // 783 obf: d.ccj._dcm
    static FLOAT32_MIN: number = -3.4 * Math.pow(10, 38);

    // 783 obf: d.ccj._dco
    static FLOAT32_MAX: number = 3.4 * Math.pow(10, 38);

    // 783 obf: d.ccj._dcq
    static readonly INT32_MAX: number = 0x7fffffff;

    // 783 obf: d.ccj._dcr
    static readonly INT32_MIN: number = -0x80000000;

    // 783 obf: d.ccj._dcs
    static readonly UINT32_MAX: number = 0xffffffff;

    // 783 obf: d.ccj._dcu
    static readonly UINT32_MIN: number = 0;

    // 783 obf: d.ccj._dcw
    static readonly BOOLEAN_TRUE: number = 1;

    // 783 obf: d.ccj.BOOLEAN_FALSE
    static BOOLEAN_FALSE: unknown;

    // 783 obf: d.ccj._dcy
    static field_6782: ArrayBuffer | undefined;

    // 783 obf: d.ccj._dcz
    static field_6783: Float32Array | undefined;

    // 783 obf: d.ccj._dda
    static field_6784: Int32Array | undefined;

    // 783 obf: d.ccj._ddb
    static field_6785: Uint32Array | undefined;

    // 783 obf: d.ccj._bg
    static init: (arg0: number) => void;

    // 783 obf: d.ccj._ddh
    static method_5201: (arg0: number) => { field_6777: number };

    // 783 obf: d.ccj._ddr
    static destruct: (arg0: {
        // 783 obf: d._ji
        poolSize: boolean;
    }) => void;

    // 783 obf: d.ccj._dds
    static method_5202: (
        arg0: { field_6777: number; field_6786: number; type: unknown; field_6782: Float32Array | Int32Array | Uint32Array | undefined }[],
        arg1?: {
            // 783 obf: d._dee
            field_6776: number;
        }
    ) => number;

    // 783 obf: d.ccj._ddu
    static method_5203: (
        arg0: { field_6786: number; field_6782: unknown[]; field_6777: number; field_6787: unknown }[],
        arg1: {
            // 783 obf: d._ddl
            field_6777: number;
        }
    ) => void;

    // 783 obf: d.ccj._ddy
    static method_5204: (
        arg0: {
            field_6788: number;
            field_6789: number;
            field_6790: number;
            type: unknown;
            field_6782: Float32Array | Int32Array | Uint32Array | undefined;
        }[]
    ) => void;

    // 783 obf: d.ccj._deg
    static method_5205: (arg0: number, arg1: { field_6786: number; field_6777: number }[]) => { field_6777: number };

    // 783 obf: d.ccj._dej
    static method_5206: (
        arg0: { field_6786: number; field_6782: unknown[]; field_6777: number; field_6787: unknown }[],
        arg1: {
            // 783 obf: d._ddl
            field_6777: number;
        }
    ) => void;
}

BufferHeap.BOOLEAN_FALSE;
// 783 obf: d.ccj.d
const field_6815 = 16777216;
// 783 obf: d.ccj.i
const field_6816 = new Uint32Array([32, 64, 128, 256, 1024, 4096, 16384, 65536, 1048576, field_6815]);
// 783 obf: d.ccj.e
const field_6817 = 524288;
// 783 obf: d.ccj.k
let field_6818: number;
// 783 obf: d.ccj._dcy
let field_6819: ArrayBuffer | undefined = (BufferHeap.field_6782 = undefined);
// 783 obf: d.ccj.j
let field_6820 = 0;
// 783 obf: d.ccj._dcz
let field_6821: Float32Array | undefined = (BufferHeap.field_6783 = undefined);
// 783 obf: d.ccj._dda
let field_6822: Int32Array | undefined = (BufferHeap.field_6784 = undefined);
// 783 obf: d.ccj._ddb
let field_6823: Uint32Array | undefined = (BufferHeap.field_6785 = undefined);
// 783 obf: d.ccj.g
const field_6824 = new Array<{
    field_6791: number;
    field_6792: { field_6793: number; field_6777: number; poolSize: boolean }[];
    field_6794: number;
}>(field_6816.length);

// 783 obf: d.ccj._bg
BufferHeap.init = (arg0: number): void => {
    field_6818 = arg0;
    field_6819 = BufferHeap.field_6782 = new ArrayBuffer(field_6818);
    field_6821 = BufferHeap.field_6783 = new Float32Array(field_6819);
    field_6822 = BufferHeap.field_6784 = new Int32Array(field_6819);
    field_6823 = BufferHeap.field_6785 = new Uint32Array(field_6819);
    for (let var1 = 0; var1 < field_6816.length; var1++) {
        let var2 = field_6817 / field_6816[var1];
        if (var2 < 1) {
            var2 = 1;
        }
        field_6824[var1] = {
            field_6791: field_6816[var1],
            field_6792: new Array<{ field_6793: number; field_6777: number; poolSize: boolean }>(var2),
            field_6794: 0
        };
    }
    const var3 = new Float32Array(2);
    var3[0] = BufferHeap.FLOAT32_MIN;
    var3[1] = BufferHeap.FLOAT32_MAX;
    BufferHeap.FLOAT32_MIN = var3[0];
    BufferHeap.FLOAT32_MAX = var3[1];
};

// 783 obf: d.ccj._ddh
BufferHeap.method_5201 = (arg0: number) => {
    if (arg0 > field_6815) {
        throw new Error('892 ' + arg0);
    }
    if (arg0 + field_6820 > field_6818) {
        throw new Error('893 ');
    }
    let var1 = 0;
    let var2 = field_6816[var1];
    while (var2 < arg0) {
        var2 = field_6816[++var1];
    }
    const var3 = field_6824[var1];
    if (var3.field_6794 === var3.field_6792.length) {
        let var4 = field_6817 / var2;
        if (var4 < 1) {
            var4 = 1;
        }
        var3.field_6792 = (
            var3.field_6792.concat as ((arg0: unknown[]) => { field_6793: number; field_6777: number; poolSize: boolean }[]) &
                typeof var3.field_6792.concat
        )(new Array<unknown>(var4));
    }
    const var5 = (var3.field_6792[var3.field_6794++] = {
        field_6793: var2,
        field_6777: field_6820 / 4,
        poolSize: true
    });
    field_6820 += var2;
    return var5;
};
// 783 obf: d.ccj.h
const method_5213 = BufferHeap.method_5201;

// 783 obf: d.ccj._ddr
BufferHeap.destruct = (arg0: {
    // 783 obf: d._ji
    poolSize: boolean;
}): void => {
    arg0.poolSize = false;
};

// 783 obf: d.ccj._dds
BufferHeap.method_5202 = (
    arg0: { field_6777: number; field_6786: number; type: unknown; field_6782: Float32Array | Int32Array | Uint32Array | undefined }[],
    arg1?: {
        // 783 obf: d._dee
        field_6776: number;
    }
): number => {
    let var1 = 0;
    if (arg1 !== undefined) {
        var1 += 4;
        var1 += arg1.field_6776 * 8;
    }
    let var2 = var1;
    for (const var3 in arg0) {
        const var4 = arg0[var3];
        var4.field_6777 = var2 / 4;
        if (var4.field_6786 === undefined) {
            var2 += 4;
        } else {
            var2 += var4.field_6786 * 4;
        }
        if (var4.type === field_6812) {
            var4.field_6782 = field_6821;
        } else if (var4.type === field_6813) {
            var4.field_6782 = field_6822;
        } else if (var4.type === field_6814) {
            var4.field_6782 = field_6823;
        }
    }
    return var2;
};

// 783 obf: d.ccj._ddu
BufferHeap.method_5203 = (
    arg0: { field_6786: number; field_6782: unknown[]; field_6777: number; field_6787: unknown }[],
    arg1: {
        // 783 obf: d._ddl
        field_6777: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_6786 === undefined) {
            var2.field_6782[arg1.field_6777 + var2.field_6777] = var2.field_6787;
        } else {
            for (let var3 = 0; var3 < var2.field_6786; var3++) {
                var2.field_6782[arg1.field_6777 + var2.field_6777 + var3] = var2.field_6787;
            }
        }
    }
};

// 783 obf: d.ccj._ddy
BufferHeap.method_5204 = (
    arg0: {
        field_6788: number;
        field_6789: number;
        field_6790: number;
        type: unknown;
        field_6782: Float32Array | Int32Array | Uint32Array | undefined;
    }[]
): void => {
    let var1 = 0;
    for (const var2 in arg0) {
        const var3 = arg0[var2];
        var3.field_6788 = var1++;
        var3.field_6789 = 1 + 2 * var3.field_6788;
        var3.field_6790 = 1 + 2 * var3.field_6788 + 1;
        if (var3.type === field_6812) {
            var3.field_6782 = field_6821;
        } else if (var3.type === field_6813) {
            var3.field_6782 = field_6822;
        } else if (var3.type === field_6814) {
            var3.field_6782 = field_6823;
        }
    }
    (arg0 as typeof arg0 & { field_6776: number }).field_6776 = var1;
};

// 783 obf: d.ccj._deg
BufferHeap.method_5205 = (arg0: number, arg1: { field_6786: number; field_6777: number }[]) => {
    let var1: string;

    let var2 = arg0;
    for (var1 in arg1) {
        const var3: {
            // 783 obf: d._dei
            field_6786: number;
            // 783 obf: d._ddl
            field_6777: number;
        } = arg1[var1];
        if (var3.field_6786 !== undefined) {
            var3.field_6777 = var2 / 4;
            var2 += var3.field_6786 * 4;
        }
    }
    const var4 = method_5213(var2);
    field_6823![var4.field_6777] = (arg1 as typeof arg1 & { field_6776: number }).field_6776;
    let var5 = 0;
    for (var1 in arg1) {
        const var6: {
            // 783 obf: d._dei
            field_6786: number;
            // 783 obf: d._ddl
            field_6777: number;
        } = arg1[var1];
        if (var6.field_6786 !== undefined) {
            field_6823![var4.field_6777 + 1 + var5 * 2] = var6.field_6777;
            field_6823![var4.field_6777 + 1 + var5 * 2 + 1] = var6.field_6786;
            var5++;
        }
    }
    return var4;
};

// 783 obf: d.ccj._dej
BufferHeap.method_5206 = (
    arg0: { field_6786: number; field_6782: unknown[]; field_6777: number; field_6787: unknown }[],
    arg1: {
        // 783 obf: d._ddl
        field_6777: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_6786 !== undefined) {
            for (let var3 = 0; var3 < var2.field_6786; var3++) {
                var2.field_6782[arg1.field_6777 + var2.field_6777 + var3] = var2.field_6787;
            }
        }
    }
};
