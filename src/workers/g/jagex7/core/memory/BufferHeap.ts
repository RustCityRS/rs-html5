// 854 obf: g.elo.q
const field_9227 = false;
// 854 obf: g.elo._dcf
const field_9228 = {
    // 854 obf: g.elo._dch
    field_8485: Float32Array
};
// 854 obf: g.elo._dcj
const field_9229 = {
    // 854 obf: g.elo._dch
    field_8485: Int32Array
};
// 854 obf: g.elo._dcl
const field_9230 = {
    // 854 obf: g.elo._dch
    field_8485: Uint32Array
};

// 854 obf: g.elo.g
// 854 obf: g.elo
export class BufferHeap {
    private constructor() {}

    // 854 obf: g.elo._dcf
    static readonly field_8484: { field_8485: unknown } = field_9228;

    // 854 obf: g.elo._dcj
    static readonly field_8486: { field_8485: unknown } = field_9229;

    // 854 obf: g.elo._dcl
    static readonly field_8487: { field_8485: unknown } = field_9230;

    // 854 obf: g.elo._dcm
    static FLOAT32_MIN: number = -3.4 * Math.pow(10, 38);

    // 854 obf: g.elo._dco
    static FLOAT32_MAX: number = 3.4 * Math.pow(10, 38);

    // 854 obf: g.elo._dcq
    static readonly INT32_MAX: number = 0x7fffffff;

    // 854 obf: g.elo._dcr
    static readonly INT32_MIN: number = -0x80000000;

    // 854 obf: g.elo._dcs
    static readonly UINT32_MAX: number = 0xffffffff;

    // 854 obf: g.elo._dcu
    static readonly UINT32_MIN: number = 0;

    // 854 obf: g.elo._dcw
    static readonly BOOLEAN_TRUE: number = 1;

    // 854 obf: g.elo.BOOLEAN_FALSE
    static BOOLEAN_FALSE: unknown;

    // 854 obf: g.elo._dcy
    static field_8488: ArrayBuffer | undefined;

    // 854 obf: g.elo._dcz
    static field_8489: Float32Array | undefined;

    // 854 obf: g.elo._dda
    static field_8490: Int32Array | undefined;

    // 854 obf: g.elo._ddb
    static field_8491: Uint32Array | undefined;

    // 854 obf: g.elo._bg
    static init: (arg0: number) => void;

    // 854 obf: g.elo._ddh
    static method_6394: (arg0: number) => { field_8483: number };

    // 854 obf: g.elo._ddr
    static destruct: (arg0: {
        // 854 obf: g._ji
        poolSize: boolean;
    }) => void;

    // 854 obf: g.elo._dds
    static method_6395: (
        arg0: { field_8483: number; field_8492: number; type: unknown; field_8488: Float32Array | Int32Array | Uint32Array | undefined }[],
        arg1?: {
            // 854 obf: g._dee
            field_8482: number;
        }
    ) => number;

    // 854 obf: g.elo._ddu
    static method_6396: (
        arg0: { field_8492: number; field_8488: unknown[]; field_8483: number; field_8493: unknown }[],
        arg1: {
            // 854 obf: g._ddl
            field_8483: number;
        }
    ) => void;

    // 854 obf: g.elo._ddy
    static method_6397: (
        arg0: {
            field_8494: number;
            field_8495: number;
            field_8496: number;
            type: unknown;
            field_8488: Float32Array | Int32Array | Uint32Array | undefined;
        }[]
    ) => void;

    // 854 obf: g.elo._deg
    static method_6398: (arg0: number, arg1: { field_8492: number; field_8483: number }[]) => { field_8483: number };

    // 854 obf: g.elo._dej
    static method_6399: (
        arg0: { field_8492: number; field_8488: unknown[]; field_8483: number; field_8493: unknown }[],
        arg1: {
            // 854 obf: g._ddl
            field_8483: number;
        }
    ) => void;
}

BufferHeap.BOOLEAN_FALSE;
// 854 obf: g.elo.d
const field_9231 = 16777216;
// 854 obf: g.elo.j
const field_9232 = new Uint32Array([32, 64, 128, 256, 1024, 4096, 16384, 65536, 1048576, field_9231]);
// 854 obf: g.elo.e
const field_9233 = 524288;
// 854 obf: g.elo.l
let field_9234: number;
// 854 obf: g.elo._dcy
let field_9235: ArrayBuffer | undefined = (BufferHeap.field_8488 = undefined);
// 854 obf: g.elo.k
let field_9236 = 0;
// 854 obf: g.elo._dcz
let field_9237: Float32Array | undefined = (BufferHeap.field_8489 = undefined);
// 854 obf: g.elo._dda
let field_9238: Int32Array | undefined = (BufferHeap.field_8490 = undefined);
// 854 obf: g.elo._ddb
let field_9239: Uint32Array | undefined = (BufferHeap.field_8491 = undefined);
// 854 obf: g.elo.h
const field_9240 = new Array<{
    field_8497: number;
    field_8498: { field_8499: number; field_8483: number; poolSize: boolean }[];
    field_8500: number;
}>(field_9232.length);

// 854 obf: g.elo._bg
BufferHeap.init = (arg0: number): void => {
    field_9234 = arg0;
    field_9235 = BufferHeap.field_8488 = new ArrayBuffer(field_9234);
    field_9237 = BufferHeap.field_8489 = new Float32Array(field_9235);
    field_9238 = BufferHeap.field_8490 = new Int32Array(field_9235);
    field_9239 = BufferHeap.field_8491 = new Uint32Array(field_9235);
    for (let var1 = 0; var1 < field_9232.length; var1++) {
        let var2 = field_9233 / field_9232[var1];
        if (var2 < 1) {
            var2 = 1;
        }
        field_9240[var1] = {
            field_8497: field_9232[var1],
            field_8498: new Array<{ field_8499: number; field_8483: number; poolSize: boolean }>(var2),
            field_8500: 0
        };
    }
    const var3 = new Float32Array(2);
    var3[0] = BufferHeap.FLOAT32_MIN;
    var3[1] = BufferHeap.FLOAT32_MAX;
    BufferHeap.FLOAT32_MIN = var3[0];
    BufferHeap.FLOAT32_MAX = var3[1];
};

// 854 obf: g.elo._ddh
BufferHeap.method_6394 = (arg0: number) => {
    if (arg0 > field_9231) {
        throw new Error('2340 ' + arg0);
    }
    if (arg0 + field_9236 > field_9234) {
        throw new Error('2341 ');
    }
    let var1 = 0;
    let var2 = field_9232[var1];
    while (var2 < arg0) {
        var2 = field_9232[++var1];
    }
    const var3 = field_9240[var1];
    if (var3.field_8500 === var3.field_8498.length) {
        let var4 = field_9233 / var2;
        if (var4 < 1) {
            var4 = 1;
        }
        var3.field_8498 = (
            var3.field_8498.concat as ((arg0: unknown[]) => { field_8499: number; field_8483: number; poolSize: boolean }[]) &
                typeof var3.field_8498.concat
        )(new Array<unknown>(var4));
    }
    const var5 = (var3.field_8498[var3.field_8500++] = {
        field_8499: var2,
        field_8483: field_9236 / 4,
        poolSize: true
    });
    field_9236 += var2;
    return var5;
};
// 854 obf: g.elo.i
const method_7007 = BufferHeap.method_6394;

// 854 obf: g.elo._ddr
BufferHeap.destruct = (arg0: {
    // 854 obf: g._ji
    poolSize: boolean;
}): void => {
    arg0.poolSize = false;
};

// 854 obf: g.elo._dds
BufferHeap.method_6395 = (
    arg0: { field_8483: number; field_8492: number; type: unknown; field_8488: Float32Array | Int32Array | Uint32Array | undefined }[],
    arg1?: {
        // 854 obf: g._dee
        field_8482: number;
    }
): number => {
    let var1 = 0;
    if (arg1 !== undefined) {
        var1 += 4;
        var1 += arg1.field_8482 * 8;
    }
    let var2 = var1;
    for (const var3 in arg0) {
        const var4 = arg0[var3];
        var4.field_8483 = var2 / 4;
        if (var4.field_8492 === undefined) {
            var2 += 4;
        } else {
            var2 += var4.field_8492 * 4;
        }
        if (var4.type === field_9228) {
            var4.field_8488 = field_9237;
        } else if (var4.type === field_9229) {
            var4.field_8488 = field_9238;
        } else if (var4.type === field_9230) {
            var4.field_8488 = field_9239;
        }
    }
    return var2;
};

// 854 obf: g.elo._ddu
BufferHeap.method_6396 = (
    arg0: { field_8492: number; field_8488: unknown[]; field_8483: number; field_8493: unknown }[],
    arg1: {
        // 854 obf: g._ddl
        field_8483: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_8492 === undefined) {
            var2.field_8488[arg1.field_8483 + var2.field_8483] = var2.field_8493;
        } else {
            for (let var3 = 0; var3 < var2.field_8492; var3++) {
                var2.field_8488[arg1.field_8483 + var2.field_8483 + var3] = var2.field_8493;
            }
        }
    }
};

// 854 obf: g.elo._ddy
BufferHeap.method_6397 = (
    arg0: {
        field_8494: number;
        field_8495: number;
        field_8496: number;
        type: unknown;
        field_8488: Float32Array | Int32Array | Uint32Array | undefined;
    }[]
): void => {
    let var1 = 0;
    for (const var2 in arg0) {
        const var3 = arg0[var2];
        var3.field_8494 = var1++;
        var3.field_8495 = 1 + 2 * var3.field_8494;
        var3.field_8496 = 1 + 2 * var3.field_8494 + 1;
        if (var3.type === field_9228) {
            var3.field_8488 = field_9237;
        } else if (var3.type === field_9229) {
            var3.field_8488 = field_9238;
        } else if (var3.type === field_9230) {
            var3.field_8488 = field_9239;
        }
    }
    (arg0 as typeof arg0 & { field_8482: number }).field_8482 = var1;
};

// 854 obf: g.elo._deg
BufferHeap.method_6398 = (arg0: number, arg1: { field_8492: number; field_8483: number }[]) => {
    let var1: string;

    let var2 = arg0;
    for (var1 in arg1) {
        const var3: {
            // 854 obf: g._dei
            field_8492: number;
            // 854 obf: g._ddl
            field_8483: number;
        } = arg1[var1];
        if (var3.field_8492 !== undefined) {
            var3.field_8483 = var2 / 4;
            var2 += var3.field_8492 * 4;
        }
    }
    const var4 = method_7007(var2);
    field_9239![var4.field_8483] = (arg1 as typeof arg1 & { field_8482: number }).field_8482;
    let var5 = 0;
    for (var1 in arg1) {
        const var6: {
            // 854 obf: g._dei
            field_8492: number;
            // 854 obf: g._ddl
            field_8483: number;
        } = arg1[var1];
        if (var6.field_8492 !== undefined) {
            field_9239![var4.field_8483 + 1 + var5 * 2] = var6.field_8483;
            field_9239![var4.field_8483 + 1 + var5 * 2 + 1] = var6.field_8492;
            var5++;
        }
    }
    return var4;
};

// 854 obf: g.elo._dej
BufferHeap.method_6399 = (
    arg0: { field_8492: number; field_8488: unknown[]; field_8483: number; field_8493: unknown }[],
    arg1: {
        // 854 obf: g._ddl
        field_8483: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_8492 !== undefined) {
            for (let var3 = 0; var3 < var2.field_8492; var3++) {
                var2.field_8488[arg1.field_8483 + var2.field_8483 + var3] = var2.field_8493;
            }
        }
    }
};
