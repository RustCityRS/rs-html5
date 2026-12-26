// 858 obf: g.elo.q
const field_7505 = false;
// 858 obf: g.elo._dcf
const field_7506 = {
    // 858 obf: g.elo._dch
    field_6761: Float32Array
};
// 858 obf: g.elo._dcj
const field_7507 = {
    // 858 obf: g.elo._dch
    field_6761: Int32Array
};
// 858 obf: g.elo._dcl
const field_7508 = {
    // 858 obf: g.elo._dch
    field_6761: Uint32Array
};

// 858 obf: g.elo.g
// 858 obf: g.elo
export class BufferHeap {
    private constructor() {}

    // 858 obf: g.elo._dcf
    static readonly field_6760: { field_6761: unknown } = field_7506;

    // 858 obf: g.elo._dcj
    static readonly field_6762: { field_6761: unknown } = field_7507;

    // 858 obf: g.elo._dcl
    static readonly field_6763: { field_6761: unknown } = field_7508;

    // 858 obf: g.elo._dcm
    static FLOAT32_MIN: number = -3.4 * Math.pow(10, 38);

    // 858 obf: g.elo._dco
    static FLOAT32_MAX: number = 3.4 * Math.pow(10, 38);

    // 858 obf: g.elo._dcq
    static readonly INT32_MAX: number = 0x7fffffff;

    // 858 obf: g.elo._dcr
    static readonly INT32_MIN: number = -0x80000000;

    // 858 obf: g.elo._dcs
    static readonly UINT32_MAX: number = 0xffffffff;

    // 858 obf: g.elo._dcu
    static readonly UINT32_MIN: number = 0;

    // 858 obf: g.elo._dcw
    static readonly BOOLEAN_TRUE: number = 1;

    // 858 obf: g.elo.BOOLEAN_FALSE
    static BOOLEAN_FALSE: unknown;

    // 858 obf: g.elo._dcy
    static field_6764: ArrayBuffer | undefined;

    // 858 obf: g.elo._dcz
    static field_6765: Float32Array | undefined;

    // 858 obf: g.elo._dda
    static field_6766: Int32Array | undefined;

    // 858 obf: g.elo._ddb
    static field_6767: Uint32Array | undefined;

    // 858 obf: g.elo._bg
    static init: (arg0: number) => void;

    // 858 obf: g.elo._ddh
    static method_5211: (arg0: number) => { field_6759: number };

    // 858 obf: g.elo._ddr
    static destruct: (arg0: {
        // 858 obf: g._ji
        poolSize: boolean;
    }) => void;

    // 858 obf: g.elo._dds
    static method_5212: (
        arg0: { field_6759: number; field_6768: number; type: unknown; field_6764: Float32Array | Int32Array | Uint32Array | undefined }[],
        arg1?: {
            // 858 obf: g._dee
            field_6758: number;
        }
    ) => number;

    // 858 obf: g.elo._ddu
    static method_5213: (
        arg0: { field_6768: number; field_6764: unknown[]; field_6759: number; field_6769: unknown }[],
        arg1: {
            // 858 obf: g._ddl
            field_6759: number;
        }
    ) => void;

    // 858 obf: g.elo._ddy
    static method_5214: (
        arg0: {
            field_6770: number;
            field_6771: number;
            field_6772: number;
            type: unknown;
            field_6764: Float32Array | Int32Array | Uint32Array | undefined;
        }[]
    ) => void;

    // 858 obf: g.elo._deg
    static method_5215: (arg0: number, arg1: { field_6768: number; field_6759: number }[]) => { field_6759: number };

    // 858 obf: g.elo._dej
    static method_5216: (
        arg0: { field_6768: number; field_6764: unknown[]; field_6759: number; field_6769: unknown }[],
        arg1: {
            // 858 obf: g._ddl
            field_6759: number;
        }
    ) => void;
}

BufferHeap.BOOLEAN_FALSE;
// 858 obf: g.elo.d
const field_7509 = 16777216;
// 858 obf: g.elo.j
const field_7510 = new Uint32Array([32, 64, 128, 256, 1024, 4096, 16384, 65536, 1048576, field_7509]);
// 858 obf: g.elo.e
const field_7511 = 524288;
// 858 obf: g.elo.l
let field_7512: number;
// 858 obf: g.elo._dcy
let field_7513: ArrayBuffer | undefined = (BufferHeap.field_6764 = undefined);
// 858 obf: g.elo.k
let field_7514 = 0;
// 858 obf: g.elo._dcz
let field_7515: Float32Array | undefined = (BufferHeap.field_6765 = undefined);
// 858 obf: g.elo._dda
let field_7516: Int32Array | undefined = (BufferHeap.field_6766 = undefined);
// 858 obf: g.elo._ddb
let field_7517: Uint32Array | undefined = (BufferHeap.field_6767 = undefined);
// 858 obf: g.elo.h
const field_7518 = new Array<{
    field_6773: number;
    field_6774: { field_6775: number; field_6759: number; poolSize: boolean }[];
    field_6776: number;
}>(field_7510.length);

// 858 obf: g.elo._bg
BufferHeap.init = (arg0: number): void => {
    field_7512 = arg0;
    field_7513 = BufferHeap.field_6764 = new ArrayBuffer(field_7512);
    field_7515 = BufferHeap.field_6765 = new Float32Array(field_7513);
    field_7516 = BufferHeap.field_6766 = new Int32Array(field_7513);
    field_7517 = BufferHeap.field_6767 = new Uint32Array(field_7513);
    for (let var1 = 0; var1 < field_7510.length; var1++) {
        let var2 = field_7511 / field_7510[var1];
        if (var2 < 1) {
            var2 = 1;
        }
        field_7518[var1] = {
            field_6773: field_7510[var1],
            field_6774: new Array<{ field_6775: number; field_6759: number; poolSize: boolean }>(var2),
            field_6776: 0
        };
    }
    const var3 = new Float32Array(2);
    var3[0] = BufferHeap.FLOAT32_MIN;
    var3[1] = BufferHeap.FLOAT32_MAX;
    BufferHeap.FLOAT32_MIN = var3[0];
    BufferHeap.FLOAT32_MAX = var3[1];
};

// 858 obf: g.elo._ddh
BufferHeap.method_5211 = (arg0: number) => {
    if (arg0 > field_7509) {
        throw new Error('2340 ' + arg0);
    }
    if (arg0 + field_7514 > field_7512) {
        throw new Error('2341 ');
    }
    let var1 = 0;
    let var2 = field_7510[var1];
    while (var2 < arg0) {
        var2 = field_7510[++var1];
    }
    const var3 = field_7518[var1];
    if (var3.field_6776 === var3.field_6774.length) {
        let var4 = field_7511 / var2;
        if (var4 < 1) {
            var4 = 1;
        }
        var3.field_6774 = (
            var3.field_6774.concat as ((arg0: unknown[]) => { field_6775: number; field_6759: number; poolSize: boolean }[]) &
                typeof var3.field_6774.concat
        )(new Array<unknown>(var4));
    }
    const var5 = (var3.field_6774[var3.field_6776++] = {
        field_6775: var2,
        field_6759: field_7514 / 4,
        poolSize: true
    });
    field_7514 += var2;
    return var5;
};
// 858 obf: g.elo.i
const method_5824 = BufferHeap.method_5211;

// 858 obf: g.elo._ddr
BufferHeap.destruct = (arg0: {
    // 858 obf: g._ji
    poolSize: boolean;
}): void => {
    arg0.poolSize = false;
};

// 858 obf: g.elo._dds
BufferHeap.method_5212 = (
    arg0: { field_6759: number; field_6768: number; type: unknown; field_6764: Float32Array | Int32Array | Uint32Array | undefined }[],
    arg1?: {
        // 858 obf: g._dee
        field_6758: number;
    }
): number => {
    let var1 = 0;
    if (arg1 !== undefined) {
        var1 += 4;
        var1 += arg1.field_6758 * 8;
    }
    let var2 = var1;
    for (const var3 in arg0) {
        const var4 = arg0[var3];
        var4.field_6759 = var2 / 4;
        if (var4.field_6768 === undefined) {
            var2 += 4;
        } else {
            var2 += var4.field_6768 * 4;
        }
        if (var4.type === field_7506) {
            var4.field_6764 = field_7515;
        } else if (var4.type === field_7507) {
            var4.field_6764 = field_7516;
        } else if (var4.type === field_7508) {
            var4.field_6764 = field_7517;
        }
    }
    return var2;
};

// 858 obf: g.elo._ddu
BufferHeap.method_5213 = (
    arg0: { field_6768: number; field_6764: unknown[]; field_6759: number; field_6769: unknown }[],
    arg1: {
        // 858 obf: g._ddl
        field_6759: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_6768 === undefined) {
            var2.field_6764[arg1.field_6759 + var2.field_6759] = var2.field_6769;
        } else {
            for (let var3 = 0; var3 < var2.field_6768; var3++) {
                var2.field_6764[arg1.field_6759 + var2.field_6759 + var3] = var2.field_6769;
            }
        }
    }
};

// 858 obf: g.elo._ddy
BufferHeap.method_5214 = (
    arg0: {
        field_6770: number;
        field_6771: number;
        field_6772: number;
        type: unknown;
        field_6764: Float32Array | Int32Array | Uint32Array | undefined;
    }[]
): void => {
    let var1 = 0;
    for (const var2 in arg0) {
        const var3 = arg0[var2];
        var3.field_6770 = var1++;
        var3.field_6771 = 1 + 2 * var3.field_6770;
        var3.field_6772 = 1 + 2 * var3.field_6770 + 1;
        if (var3.type === field_7506) {
            var3.field_6764 = field_7515;
        } else if (var3.type === field_7507) {
            var3.field_6764 = field_7516;
        } else if (var3.type === field_7508) {
            var3.field_6764 = field_7517;
        }
    }
    (arg0 as typeof arg0 & { field_6758: number }).field_6758 = var1;
};

// 858 obf: g.elo._deg
BufferHeap.method_5215 = (arg0: number, arg1: { field_6768: number; field_6759: number }[]) => {
    let var1: string;

    let var2 = arg0;
    for (var1 in arg1) {
        const var3: {
            // 858 obf: g._dei
            field_6768: number;
            // 858 obf: g._ddl
            field_6759: number;
        } = arg1[var1];
        if (var3.field_6768 !== undefined) {
            var3.field_6759 = var2 / 4;
            var2 += var3.field_6768 * 4;
        }
    }
    const var4 = method_5824(var2);
    field_7517![var4.field_6759] = (arg1 as typeof arg1 & { field_6758: number }).field_6758;
    let var5 = 0;
    for (var1 in arg1) {
        const var6: {
            // 858 obf: g._dei
            field_6768: number;
            // 858 obf: g._ddl
            field_6759: number;
        } = arg1[var1];
        if (var6.field_6768 !== undefined) {
            field_7517![var4.field_6759 + 1 + var5 * 2] = var6.field_6759;
            field_7517![var4.field_6759 + 1 + var5 * 2 + 1] = var6.field_6768;
            var5++;
        }
    }
    return var4;
};

// 858 obf: g.elo._dej
BufferHeap.method_5216 = (
    arg0: { field_6768: number; field_6764: unknown[]; field_6759: number; field_6769: unknown }[],
    arg1: {
        // 858 obf: g._ddl
        field_6759: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_6768 !== undefined) {
            for (let var3 = 0; var3 < var2.field_6768; var3++) {
                var2.field_6764[arg1.field_6759 + var2.field_6759 + var3] = var2.field_6769;
            }
        }
    }
};
