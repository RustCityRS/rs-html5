// 822 obf: g.elo.q
const field_9248 = false;
// 822 obf: g.elo._dcf
const field_9249 = {
    // 822 obf: g.elo._dch
    field_8505: Float32Array
};
// 822 obf: g.elo._dcj
const field_9250 = {
    // 822 obf: g.elo._dch
    field_8505: Int32Array
};
// 822 obf: g.elo._dcl
const field_9251 = {
    // 822 obf: g.elo._dch
    field_8505: Uint32Array
};

// 822 obf: g.elo.g
// 822 obf: g.elo
export class BufferHeap {
    private constructor() {}

    // 822 obf: g.elo._dcf
    static readonly field_8504: { field_8505: unknown } = field_9249;

    // 822 obf: g.elo._dcj
    static readonly field_8506: { field_8505: unknown } = field_9250;

    // 822 obf: g.elo._dcl
    static readonly field_8507: { field_8505: unknown } = field_9251;

    // 822 obf: g.elo._dcm
    static FLOAT32_MIN: number = -3.4 * Math.pow(10, 38);

    // 822 obf: g.elo._dco
    static FLOAT32_MAX: number = 3.4 * Math.pow(10, 38);

    // 822 obf: g.elo._dcq
    static readonly INT32_MAX: number = 0x7fffffff;

    // 822 obf: g.elo._dcr
    static readonly INT32_MIN: number = -0x80000000;

    // 822 obf: g.elo._dcs
    static readonly UINT32_MAX: number = 0xffffffff;

    // 822 obf: g.elo._dcu
    static readonly UINT32_MIN: number = 0;

    // 822 obf: g.elo._dcw
    static readonly BOOLEAN_TRUE: number = 1;

    // 822 obf: g.elo.BOOLEAN_FALSE
    static BOOLEAN_FALSE: unknown;

    // 822 obf: g.elo._dcy
    static field_8508: ArrayBuffer | undefined;

    // 822 obf: g.elo._dcz
    static field_8509: Float32Array | undefined;

    // 822 obf: g.elo._dda
    static field_8510: Int32Array | undefined;

    // 822 obf: g.elo._ddb
    static field_8511: Uint32Array | undefined;

    // 822 obf: g.elo._bg
    static init: (arg0: number) => void;

    // 822 obf: g.elo._ddh
    static method_6410: (arg0: number) => { field_8503: number };

    // 822 obf: g.elo._ddr
    static destruct: (arg0: {
        // 822 obf: g._ji
        poolSize: boolean;
    }) => void;

    // 822 obf: g.elo._dds
    static method_6411: (
        arg0: { field_8503: number; field_8512: number; type: unknown; field_8508: Float32Array | Int32Array | Uint32Array | undefined }[],
        arg1?: {
            // 822 obf: g._dee
            field_8502: number;
        }
    ) => number;

    // 822 obf: g.elo._ddu
    static method_6412: (
        arg0: { field_8512: number; field_8508: unknown[]; field_8503: number; field_8513: unknown }[],
        arg1: {
            // 822 obf: g._ddl
            field_8503: number;
        }
    ) => void;

    // 822 obf: g.elo._ddy
    static method_6413: (
        arg0: {
            field_8514: number;
            field_8515: number;
            field_8516: number;
            type: unknown;
            field_8508: Float32Array | Int32Array | Uint32Array | undefined;
        }[]
    ) => void;

    // 822 obf: g.elo._deg
    static method_6414: (arg0: number, arg1: { field_8512: number; field_8503: number }[]) => { field_8503: number };

    // 822 obf: g.elo._dej
    static method_6415: (
        arg0: { field_8512: number; field_8508: unknown[]; field_8503: number; field_8513: unknown }[],
        arg1: {
            // 822 obf: g._ddl
            field_8503: number;
        }
    ) => void;
}

BufferHeap.BOOLEAN_FALSE;
// 822 obf: g.elo.d
const field_9252 = 16777216;
// 822 obf: g.elo.j
const field_9253 = new Uint32Array([32, 64, 128, 256, 1024, 4096, 16384, 65536, 1048576, field_9252]);
// 822 obf: g.elo.e
const field_9254 = 524288;
// 822 obf: g.elo.l
let field_9255: number;
// 822 obf: g.elo._dcy
let field_9256: ArrayBuffer | undefined = (BufferHeap.field_8508 = undefined);
// 822 obf: g.elo.k
let field_9257 = 0;
// 822 obf: g.elo._dcz
let field_9258: Float32Array | undefined = (BufferHeap.field_8509 = undefined);
// 822 obf: g.elo._dda
let field_9259: Int32Array | undefined = (BufferHeap.field_8510 = undefined);
// 822 obf: g.elo._ddb
let field_9260: Uint32Array | undefined = (BufferHeap.field_8511 = undefined);
// 822 obf: g.elo.h
const field_9261 = new Array<{
    field_8517: number;
    field_8518: { field_8519: number; field_8503: number; poolSize: boolean }[];
    field_8520: number;
}>(field_9253.length);

// 822 obf: g.elo._bg
BufferHeap.init = (arg0: number): void => {
    field_9255 = arg0;
    field_9256 = BufferHeap.field_8508 = new ArrayBuffer(field_9255);
    field_9258 = BufferHeap.field_8509 = new Float32Array(field_9256);
    field_9259 = BufferHeap.field_8510 = new Int32Array(field_9256);
    field_9260 = BufferHeap.field_8511 = new Uint32Array(field_9256);
    for (let var1 = 0; var1 < field_9253.length; var1++) {
        let var2 = field_9254 / field_9253[var1];
        if (var2 < 1) {
            var2 = 1;
        }
        field_9261[var1] = {
            field_8517: field_9253[var1],
            field_8518: new Array<{ field_8519: number; field_8503: number; poolSize: boolean }>(var2),
            field_8520: 0
        };
    }
    const var3 = new Float32Array(2);
    var3[0] = BufferHeap.FLOAT32_MIN;
    var3[1] = BufferHeap.FLOAT32_MAX;
    BufferHeap.FLOAT32_MIN = var3[0];
    BufferHeap.FLOAT32_MAX = var3[1];
};

// 822 obf: g.elo._ddh
BufferHeap.method_6410 = (arg0: number) => {
    if (arg0 > field_9252) {
        throw new Error('2340 ' + arg0);
    }
    if (arg0 + field_9257 > field_9255) {
        throw new Error('2341 ');
    }
    let var1 = 0;
    let var2 = field_9253[var1];
    while (var2 < arg0) {
        var2 = field_9253[++var1];
    }
    const var3 = field_9261[var1];
    if (var3.field_8520 === var3.field_8518.length) {
        let var4 = field_9254 / var2;
        if (var4 < 1) {
            var4 = 1;
        }
        var3.field_8518 = (
            var3.field_8518.concat as ((arg0: unknown[]) => { field_8519: number; field_8503: number; poolSize: boolean }[]) &
                typeof var3.field_8518.concat
        )(new Array<unknown>(var4));
    }
    const var5 = (var3.field_8518[var3.field_8520++] = {
        field_8519: var2,
        field_8503: field_9257 / 4,
        poolSize: true
    });
    field_9257 += var2;
    return var5;
};
// 822 obf: g.elo.i
const method_7023 = BufferHeap.method_6410;

// 822 obf: g.elo._ddr
BufferHeap.destruct = (arg0: {
    // 822 obf: g._ji
    poolSize: boolean;
}): void => {
    arg0.poolSize = false;
};

// 822 obf: g.elo._dds
BufferHeap.method_6411 = (
    arg0: { field_8503: number; field_8512: number; type: unknown; field_8508: Float32Array | Int32Array | Uint32Array | undefined }[],
    arg1?: {
        // 822 obf: g._dee
        field_8502: number;
    }
): number => {
    let var1 = 0;
    if (arg1 !== undefined) {
        var1 += 4;
        var1 += arg1.field_8502 * 8;
    }
    let var2 = var1;
    for (const var3 in arg0) {
        const var4 = arg0[var3];
        var4.field_8503 = var2 / 4;
        if (var4.field_8512 === undefined) {
            var2 += 4;
        } else {
            var2 += var4.field_8512 * 4;
        }
        if (var4.type === field_9249) {
            var4.field_8508 = field_9258;
        } else if (var4.type === field_9250) {
            var4.field_8508 = field_9259;
        } else if (var4.type === field_9251) {
            var4.field_8508 = field_9260;
        }
    }
    return var2;
};

// 822 obf: g.elo._ddu
BufferHeap.method_6412 = (
    arg0: { field_8512: number; field_8508: unknown[]; field_8503: number; field_8513: unknown }[],
    arg1: {
        // 822 obf: g._ddl
        field_8503: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_8512 === undefined) {
            var2.field_8508[arg1.field_8503 + var2.field_8503] = var2.field_8513;
        } else {
            for (let var3 = 0; var3 < var2.field_8512; var3++) {
                var2.field_8508[arg1.field_8503 + var2.field_8503 + var3] = var2.field_8513;
            }
        }
    }
};

// 822 obf: g.elo._ddy
BufferHeap.method_6413 = (
    arg0: {
        field_8514: number;
        field_8515: number;
        field_8516: number;
        type: unknown;
        field_8508: Float32Array | Int32Array | Uint32Array | undefined;
    }[]
): void => {
    let var1 = 0;
    for (const var2 in arg0) {
        const var3 = arg0[var2];
        var3.field_8514 = var1++;
        var3.field_8515 = 1 + 2 * var3.field_8514;
        var3.field_8516 = 1 + 2 * var3.field_8514 + 1;
        if (var3.type === field_9249) {
            var3.field_8508 = field_9258;
        } else if (var3.type === field_9250) {
            var3.field_8508 = field_9259;
        } else if (var3.type === field_9251) {
            var3.field_8508 = field_9260;
        }
    }
    (arg0 as typeof arg0 & { field_8502: number }).field_8502 = var1;
};

// 822 obf: g.elo._deg
BufferHeap.method_6414 = (arg0: number, arg1: { field_8512: number; field_8503: number }[]) => {
    let var1: string;

    let var2 = arg0;
    for (var1 in arg1) {
        const var3: {
            // 822 obf: g._dei
            field_8512: number;
            // 822 obf: g._ddl
            field_8503: number;
        } = arg1[var1];
        if (var3.field_8512 !== undefined) {
            var3.field_8503 = var2 / 4;
            var2 += var3.field_8512 * 4;
        }
    }
    const var4 = method_7023(var2);
    field_9260![var4.field_8503] = (arg1 as typeof arg1 & { field_8502: number }).field_8502;
    let var5 = 0;
    for (var1 in arg1) {
        const var6: {
            // 822 obf: g._dei
            field_8512: number;
            // 822 obf: g._ddl
            field_8503: number;
        } = arg1[var1];
        if (var6.field_8512 !== undefined) {
            field_9260![var4.field_8503 + 1 + var5 * 2] = var6.field_8503;
            field_9260![var4.field_8503 + 1 + var5 * 2 + 1] = var6.field_8512;
            var5++;
        }
    }
    return var4;
};

// 822 obf: g.elo._dej
BufferHeap.method_6415 = (
    arg0: { field_8512: number; field_8508: unknown[]; field_8503: number; field_8513: unknown }[],
    arg1: {
        // 822 obf: g._ddl
        field_8503: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_8512 !== undefined) {
            for (let var3 = 0; var3 < var2.field_8512; var3++) {
                var2.field_8508[arg1.field_8503 + var2.field_8503 + var3] = var2.field_8513;
            }
        }
    }
};
