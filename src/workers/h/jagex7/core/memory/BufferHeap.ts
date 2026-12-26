// 855 obf: h.elo.q
const field_9221 = false;
// 855 obf: h.elo._dcf
const field_9222 = {
    // 855 obf: h.elo._dch
    field_8477: Float32Array
};
// 855 obf: h.elo._dcj
const field_9223 = {
    // 855 obf: h.elo._dch
    field_8477: Int32Array
};
// 855 obf: h.elo._dcl
const field_9224 = {
    // 855 obf: h.elo._dch
    field_8477: Uint32Array
};

// 855 obf: h.elo.g
// 855 obf: h.elo
export class BufferHeap {
    private constructor() {}

    // 855 obf: h.elo._dcf
    static readonly field_8476: { field_8477: unknown } = field_9222;

    // 855 obf: h.elo._dcj
    static readonly field_8478: { field_8477: unknown } = field_9223;

    // 855 obf: h.elo._dcl
    static readonly field_8479: { field_8477: unknown } = field_9224;

    // 855 obf: h.elo._dcm
    static FLOAT32_MIN: number = -3.4 * Math.pow(10, 38);

    // 855 obf: h.elo._dco
    static FLOAT32_MAX: number = 3.4 * Math.pow(10, 38);

    // 855 obf: h.elo._dcq
    static readonly INT32_MAX: number = 0x7fffffff;

    // 855 obf: h.elo._dcr
    static readonly INT32_MIN: number = -0x80000000;

    // 855 obf: h.elo._dcs
    static readonly UINT32_MAX: number = 0xffffffff;

    // 855 obf: h.elo._dcu
    static readonly UINT32_MIN: number = 0;

    // 855 obf: h.elo._dcw
    static readonly BOOLEAN_TRUE: number = 1;

    // 855 obf: h.elo.BOOLEAN_FALSE
    static BOOLEAN_FALSE: unknown;

    // 855 obf: h.elo._dcy
    static field_8480: ArrayBuffer | undefined;

    // 855 obf: h.elo._dcz
    static field_8481: Float32Array | undefined;

    // 855 obf: h.elo._dda
    static field_8482: Int32Array | undefined;

    // 855 obf: h.elo._ddb
    static field_8483: Uint32Array | undefined;

    // 855 obf: h.elo._bg
    static init: (arg0: number) => void;

    // 855 obf: h.elo._ddh
    static method_6399: (arg0: number) => { field_8475: number };

    // 855 obf: h.elo._ddr
    static destruct: (arg0: {
        // 855 obf: h._ji
        poolSize: boolean;
    }) => void;

    // 855 obf: h.elo._dds
    static method_6400: (
        arg0: { field_8475: number; field_8484: number; type: unknown; field_8480: Float32Array | Int32Array | Uint32Array | undefined }[],
        arg1?: {
            // 855 obf: h._dee
            field_8474: number;
        }
    ) => number;

    // 855 obf: h.elo._ddu
    static method_6401: (
        arg0: { field_8484: number; field_8480: unknown[]; field_8475: number; field_8485: unknown }[],
        arg1: {
            // 855 obf: h._ddl
            field_8475: number;
        }
    ) => void;

    // 855 obf: h.elo._ddy
    static method_6402: (
        arg0: {
            field_8486: number;
            field_8487: number;
            field_8488: number;
            type: unknown;
            field_8480: Float32Array | Int32Array | Uint32Array | undefined;
        }[]
    ) => void;

    // 855 obf: h.elo._deg
    static method_6403: (arg0: number, arg1: { field_8484: number; field_8475: number }[]) => { field_8475: number };

    // 855 obf: h.elo._dej
    static method_6404: (
        arg0: { field_8484: number; field_8480: unknown[]; field_8475: number; field_8485: unknown }[],
        arg1: {
            // 855 obf: h._ddl
            field_8475: number;
        }
    ) => void;
}

BufferHeap.BOOLEAN_FALSE;
// 855 obf: h.elo.d
const field_9225 = 16777216;
// 855 obf: h.elo.j
const field_9226 = new Uint32Array([32, 64, 128, 256, 1024, 4096, 16384, 65536, 1048576, field_9225]);
// 855 obf: h.elo.e
const field_9227 = 524288;
// 855 obf: h.elo.l
let field_9228: number;
// 855 obf: h.elo._dcy
let field_9229: ArrayBuffer | undefined = (BufferHeap.field_8480 = undefined);
// 855 obf: h.elo.k
let field_9230 = 0;
// 855 obf: h.elo._dcz
let field_9231: Float32Array | undefined = (BufferHeap.field_8481 = undefined);
// 855 obf: h.elo._dda
let field_9232: Int32Array | undefined = (BufferHeap.field_8482 = undefined);
// 855 obf: h.elo._ddb
let field_9233: Uint32Array | undefined = (BufferHeap.field_8483 = undefined);
// 855 obf: h.elo.h
const field_9234 = new Array<{
    field_8489: number;
    field_8490: { field_8491: number; field_8475: number; poolSize: boolean }[];
    field_8492: number;
}>(field_9226.length);

// 855 obf: h.elo._bg
BufferHeap.init = (arg0: number): void => {
    field_9228 = arg0;
    field_9229 = BufferHeap.field_8480 = new ArrayBuffer(field_9228);
    field_9231 = BufferHeap.field_8481 = new Float32Array(field_9229);
    field_9232 = BufferHeap.field_8482 = new Int32Array(field_9229);
    field_9233 = BufferHeap.field_8483 = new Uint32Array(field_9229);
    for (let var1 = 0; var1 < field_9226.length; var1++) {
        let var2 = field_9227 / field_9226[var1];
        if (var2 < 1) {
            var2 = 1;
        }
        field_9234[var1] = {
            field_8489: field_9226[var1],
            field_8490: new Array<{ field_8491: number; field_8475: number; poolSize: boolean }>(var2),
            field_8492: 0
        };
    }
    const var3 = new Float32Array(2);
    var3[0] = BufferHeap.FLOAT32_MIN;
    var3[1] = BufferHeap.FLOAT32_MAX;
    BufferHeap.FLOAT32_MIN = var3[0];
    BufferHeap.FLOAT32_MAX = var3[1];
};

// 855 obf: h.elo._ddh
BufferHeap.method_6399 = (arg0: number) => {
    if (arg0 > field_9225) {
        throw new Error('2340 ' + arg0);
    }
    if (arg0 + field_9230 > field_9228) {
        throw new Error('2341 ');
    }
    let var1 = 0;
    let var2 = field_9226[var1];
    while (var2 < arg0) {
        var2 = field_9226[++var1];
    }
    const var3 = field_9234[var1];
    if (var3.field_8492 === var3.field_8490.length) {
        let var4 = field_9227 / var2;
        if (var4 < 1) {
            var4 = 1;
        }
        var3.field_8490 = (
            var3.field_8490.concat as ((arg0: unknown[]) => { field_8491: number; field_8475: number; poolSize: boolean }[]) &
                typeof var3.field_8490.concat
        )(new Array<unknown>(var4));
    }
    const var5 = (var3.field_8490[var3.field_8492++] = {
        field_8491: var2,
        field_8475: field_9230 / 4,
        poolSize: true
    });
    field_9230 += var2;
    return var5;
};
// 855 obf: h.elo.i
const method_7010 = BufferHeap.method_6399;

// 855 obf: h.elo._ddr
BufferHeap.destruct = (arg0: {
    // 855 obf: h._ji
    poolSize: boolean;
}): void => {
    arg0.poolSize = false;
};

// 855 obf: h.elo._dds
BufferHeap.method_6400 = (
    arg0: { field_8475: number; field_8484: number; type: unknown; field_8480: Float32Array | Int32Array | Uint32Array | undefined }[],
    arg1?: {
        // 855 obf: h._dee
        field_8474: number;
    }
): number => {
    let var1 = 0;
    if (arg1 !== undefined) {
        var1 += 4;
        var1 += arg1.field_8474 * 8;
    }
    let var2 = var1;
    for (const var3 in arg0) {
        const var4 = arg0[var3];
        var4.field_8475 = var2 / 4;
        if (var4.field_8484 === undefined) {
            var2 += 4;
        } else {
            var2 += var4.field_8484 * 4;
        }
        if (var4.type === field_9222) {
            var4.field_8480 = field_9231;
        } else if (var4.type === field_9223) {
            var4.field_8480 = field_9232;
        } else if (var4.type === field_9224) {
            var4.field_8480 = field_9233;
        }
    }
    return var2;
};

// 855 obf: h.elo._ddu
BufferHeap.method_6401 = (
    arg0: { field_8484: number; field_8480: unknown[]; field_8475: number; field_8485: unknown }[],
    arg1: {
        // 855 obf: h._ddl
        field_8475: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_8484 === undefined) {
            var2.field_8480[arg1.field_8475 + var2.field_8475] = var2.field_8485;
        } else {
            for (let var3 = 0; var3 < var2.field_8484; var3++) {
                var2.field_8480[arg1.field_8475 + var2.field_8475 + var3] = var2.field_8485;
            }
        }
    }
};

// 855 obf: h.elo._ddy
BufferHeap.method_6402 = (
    arg0: {
        field_8486: number;
        field_8487: number;
        field_8488: number;
        type: unknown;
        field_8480: Float32Array | Int32Array | Uint32Array | undefined;
    }[]
): void => {
    let var1 = 0;
    for (const var2 in arg0) {
        const var3 = arg0[var2];
        var3.field_8486 = var1++;
        var3.field_8487 = 1 + 2 * var3.field_8486;
        var3.field_8488 = 1 + 2 * var3.field_8486 + 1;
        if (var3.type === field_9222) {
            var3.field_8480 = field_9231;
        } else if (var3.type === field_9223) {
            var3.field_8480 = field_9232;
        } else if (var3.type === field_9224) {
            var3.field_8480 = field_9233;
        }
    }
    (arg0 as typeof arg0 & { field_8474: number }).field_8474 = var1;
};

// 855 obf: h.elo._deg
BufferHeap.method_6403 = (arg0: number, arg1: { field_8484: number; field_8475: number }[]) => {
    let var1: string;

    let var2 = arg0;
    for (var1 in arg1) {
        const var3: {
            // 855 obf: h._dei
            field_8484: number;
            // 855 obf: h._ddl
            field_8475: number;
        } = arg1[var1];
        if (var3.field_8484 !== undefined) {
            var3.field_8475 = var2 / 4;
            var2 += var3.field_8484 * 4;
        }
    }
    const var4 = method_7010(var2);
    field_9233![var4.field_8475] = (arg1 as typeof arg1 & { field_8474: number }).field_8474;
    let var5 = 0;
    for (var1 in arg1) {
        const var6: {
            // 855 obf: h._dei
            field_8484: number;
            // 855 obf: h._ddl
            field_8475: number;
        } = arg1[var1];
        if (var6.field_8484 !== undefined) {
            field_9233![var4.field_8475 + 1 + var5 * 2] = var6.field_8475;
            field_9233![var4.field_8475 + 1 + var5 * 2 + 1] = var6.field_8484;
            var5++;
        }
    }
    return var4;
};

// 855 obf: h.elo._dej
BufferHeap.method_6404 = (
    arg0: { field_8484: number; field_8480: unknown[]; field_8475: number; field_8485: unknown }[],
    arg1: {
        // 855 obf: h._ddl
        field_8475: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_8484 !== undefined) {
            for (let var3 = 0; var3 < var2.field_8484; var3++) {
                var2.field_8480[arg1.field_8475 + var2.field_8475 + var3] = var2.field_8485;
            }
        }
    }
};
