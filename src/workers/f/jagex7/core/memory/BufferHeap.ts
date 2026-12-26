// 831 obf: f.elo.q
const field_9291 = false;
// 831 obf: f.elo._dcf
const field_9292 = {
    // 831 obf: f.elo._dch
    field_8549: Float32Array
};
// 831 obf: f.elo._dcj
const field_9293 = {
    // 831 obf: f.elo._dch
    field_8549: Int32Array
};
// 831 obf: f.elo._dcl
const field_9294 = {
    // 831 obf: f.elo._dch
    field_8549: Uint32Array
};

// 831 obf: f.elo.g
// 831 obf: f.elo
export class BufferHeap {
    private constructor() {}

    // 831 obf: f.elo._dcf
    static readonly field_8548: { field_8549: unknown } = field_9292;

    // 831 obf: f.elo._dcj
    static readonly field_8550: { field_8549: unknown } = field_9293;

    // 831 obf: f.elo._dcl
    static readonly field_8551: { field_8549: unknown } = field_9294;

    // 831 obf: f.elo._dcm
    static FLOAT32_MIN: number = -3.4 * Math.pow(10, 38);

    // 831 obf: f.elo._dco
    static FLOAT32_MAX: number = 3.4 * Math.pow(10, 38);

    // 831 obf: f.elo._dcq
    static readonly INT32_MAX: number = 0x7fffffff;

    // 831 obf: f.elo._dcr
    static readonly INT32_MIN: number = -0x80000000;

    // 831 obf: f.elo._dcs
    static readonly UINT32_MAX: number = 0xffffffff;

    // 831 obf: f.elo._dcu
    static readonly UINT32_MIN: number = 0;

    // 831 obf: f.elo._dcw
    static readonly BOOLEAN_TRUE: number = 1;

    // 831 obf: f.elo.BOOLEAN_FALSE
    static BOOLEAN_FALSE: unknown;

    // 831 obf: f.elo._dcy
    static field_8552: ArrayBuffer | undefined;

    // 831 obf: f.elo._dcz
    static field_8553: Float32Array | undefined;

    // 831 obf: f.elo._dda
    static field_8554: Int32Array | undefined;

    // 831 obf: f.elo._ddb
    static field_8555: Uint32Array | undefined;

    // 831 obf: f.elo._bg
    static init: (arg0: number) => void;

    // 831 obf: f.elo._ddh
    static method_6387: (arg0: number) => { field_8547: number };

    // 831 obf: f.elo._ddr
    static destruct: (arg0: {
        // 831 obf: f._ji
        poolSize: boolean;
    }) => void;

    // 831 obf: f.elo._dds
    static method_6388: (
        arg0: { field_8547: number; field_8556: number; type: unknown; field_8552: Float32Array | Int32Array | Uint32Array | undefined }[],
        arg1?: {
            // 831 obf: f._dee
            field_8546: number;
        }
    ) => number;

    // 831 obf: f.elo._ddu
    static method_6389: (
        arg0: { field_8556: number; field_8552: unknown[]; field_8547: number; field_8557: unknown }[],
        arg1: {
            // 831 obf: f._ddl
            field_8547: number;
        }
    ) => void;

    // 831 obf: f.elo._ddy
    static method_6390: (
        arg0: {
            field_8558: number;
            field_8559: number;
            field_8560: number;
            type: unknown;
            field_8552: Float32Array | Int32Array | Uint32Array | undefined;
        }[]
    ) => void;

    // 831 obf: f.elo._deg
    static method_6391: (arg0: number, arg1: { field_8556: number; field_8547: number }[]) => { field_8547: number };

    // 831 obf: f.elo._dej
    static method_6392: (
        arg0: { field_8556: number; field_8552: unknown[]; field_8547: number; field_8557: unknown }[],
        arg1: {
            // 831 obf: f._ddl
            field_8547: number;
        }
    ) => void;
}

BufferHeap.BOOLEAN_FALSE;
// 831 obf: f.elo.d
const field_9295 = 16777216;
// 831 obf: f.elo.j
const field_9296 = new Uint32Array([32, 64, 128, 256, 1024, 4096, 16384, 65536, 1048576, field_9295]);
// 831 obf: f.elo.e
const field_9297 = 524288;
// 831 obf: f.elo.l
let field_9298: number;
// 831 obf: f.elo._dcy
let field_9299: ArrayBuffer | undefined = (BufferHeap.field_8552 = undefined);
// 831 obf: f.elo.k
let field_9300 = 0;
// 831 obf: f.elo._dcz
let field_9301: Float32Array | undefined = (BufferHeap.field_8553 = undefined);
// 831 obf: f.elo._dda
let field_9302: Int32Array | undefined = (BufferHeap.field_8554 = undefined);
// 831 obf: f.elo._ddb
let field_9303: Uint32Array | undefined = (BufferHeap.field_8555 = undefined);
// 831 obf: f.elo.h
const field_9304 = new Array<{
    field_8561: number;
    field_8562: { field_8563: number; field_8547: number; poolSize: boolean }[];
    field_8564: number;
}>(field_9296.length);

// 831 obf: f.elo._bg
BufferHeap.init = (arg0: number): void => {
    field_9298 = arg0;
    field_9299 = BufferHeap.field_8552 = new ArrayBuffer(field_9298);
    field_9301 = BufferHeap.field_8553 = new Float32Array(field_9299);
    field_9302 = BufferHeap.field_8554 = new Int32Array(field_9299);
    field_9303 = BufferHeap.field_8555 = new Uint32Array(field_9299);
    for (let var1 = 0; var1 < field_9296.length; var1++) {
        let var2 = field_9297 / field_9296[var1];
        if (var2 < 1) {
            var2 = 1;
        }
        field_9304[var1] = {
            field_8561: field_9296[var1],
            field_8562: new Array<{ field_8563: number; field_8547: number; poolSize: boolean }>(var2),
            field_8564: 0
        };
    }
    const var3 = new Float32Array(2);
    var3[0] = BufferHeap.FLOAT32_MIN;
    var3[1] = BufferHeap.FLOAT32_MAX;
    BufferHeap.FLOAT32_MIN = var3[0];
    BufferHeap.FLOAT32_MAX = var3[1];
};

// 831 obf: f.elo._ddh
BufferHeap.method_6387 = (arg0: number) => {
    if (arg0 > field_9295) {
        throw new Error('2340 ' + arg0);
    }
    if (arg0 + field_9300 > field_9298) {
        throw new Error('2341 ');
    }
    let var1 = 0;
    let var2 = field_9296[var1];
    while (var2 < arg0) {
        var2 = field_9296[++var1];
    }
    const var3 = field_9304[var1];
    if (var3.field_8564 === var3.field_8562.length) {
        let var4 = field_9297 / var2;
        if (var4 < 1) {
            var4 = 1;
        }
        var3.field_8562 = (
            var3.field_8562.concat as ((arg0: unknown[]) => { field_8563: number; field_8547: number; poolSize: boolean }[]) &
                typeof var3.field_8562.concat
        )(new Array<unknown>(var4));
    }
    const var5 = (var3.field_8562[var3.field_8564++] = {
        field_8563: var2,
        field_8547: field_9300 / 4,
        poolSize: true
    });
    field_9300 += var2;
    return var5;
};
// 831 obf: f.elo.i
const method_6999 = BufferHeap.method_6387;

// 831 obf: f.elo._ddr
BufferHeap.destruct = (arg0: {
    // 831 obf: f._ji
    poolSize: boolean;
}): void => {
    arg0.poolSize = false;
};

// 831 obf: f.elo._dds
BufferHeap.method_6388 = (
    arg0: { field_8547: number; field_8556: number; type: unknown; field_8552: Float32Array | Int32Array | Uint32Array | undefined }[],
    arg1?: {
        // 831 obf: f._dee
        field_8546: number;
    }
): number => {
    let var1 = 0;
    if (arg1 !== undefined) {
        var1 += 4;
        var1 += arg1.field_8546 * 8;
    }
    let var2 = var1;
    for (const var3 in arg0) {
        const var4 = arg0[var3];
        var4.field_8547 = var2 / 4;
        if (var4.field_8556 === undefined) {
            var2 += 4;
        } else {
            var2 += var4.field_8556 * 4;
        }
        if (var4.type === field_9292) {
            var4.field_8552 = field_9301;
        } else if (var4.type === field_9293) {
            var4.field_8552 = field_9302;
        } else if (var4.type === field_9294) {
            var4.field_8552 = field_9303;
        }
    }
    return var2;
};

// 831 obf: f.elo._ddu
BufferHeap.method_6389 = (
    arg0: { field_8556: number; field_8552: unknown[]; field_8547: number; field_8557: unknown }[],
    arg1: {
        // 831 obf: f._ddl
        field_8547: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_8556 === undefined) {
            var2.field_8552[arg1.field_8547 + var2.field_8547] = var2.field_8557;
        } else {
            for (let var3 = 0; var3 < var2.field_8556; var3++) {
                var2.field_8552[arg1.field_8547 + var2.field_8547 + var3] = var2.field_8557;
            }
        }
    }
};

// 831 obf: f.elo._ddy
BufferHeap.method_6390 = (
    arg0: {
        field_8558: number;
        field_8559: number;
        field_8560: number;
        type: unknown;
        field_8552: Float32Array | Int32Array | Uint32Array | undefined;
    }[]
): void => {
    let var1 = 0;
    for (const var2 in arg0) {
        const var3 = arg0[var2];
        var3.field_8558 = var1++;
        var3.field_8559 = 1 + 2 * var3.field_8558;
        var3.field_8560 = 1 + 2 * var3.field_8558 + 1;
        if (var3.type === field_9292) {
            var3.field_8552 = field_9301;
        } else if (var3.type === field_9293) {
            var3.field_8552 = field_9302;
        } else if (var3.type === field_9294) {
            var3.field_8552 = field_9303;
        }
    }
    (arg0 as typeof arg0 & { field_8546: number }).field_8546 = var1;
};

// 831 obf: f.elo._deg
BufferHeap.method_6391 = (arg0: number, arg1: { field_8556: number; field_8547: number }[]) => {
    let var1: string;

    let var2 = arg0;
    for (var1 in arg1) {
        const var3: {
            // 831 obf: f._dei
            field_8556: number;
            // 831 obf: f._ddl
            field_8547: number;
        } = arg1[var1];
        if (var3.field_8556 !== undefined) {
            var3.field_8547 = var2 / 4;
            var2 += var3.field_8556 * 4;
        }
    }
    const var4 = method_6999(var2);
    field_9303![var4.field_8547] = (arg1 as typeof arg1 & { field_8546: number }).field_8546;
    let var5 = 0;
    for (var1 in arg1) {
        const var6: {
            // 831 obf: f._dei
            field_8556: number;
            // 831 obf: f._ddl
            field_8547: number;
        } = arg1[var1];
        if (var6.field_8556 !== undefined) {
            field_9303![var4.field_8547 + 1 + var5 * 2] = var6.field_8547;
            field_9303![var4.field_8547 + 1 + var5 * 2 + 1] = var6.field_8556;
            var5++;
        }
    }
    return var4;
};

// 831 obf: f.elo._dej
BufferHeap.method_6392 = (
    arg0: { field_8556: number; field_8552: unknown[]; field_8547: number; field_8557: unknown }[],
    arg1: {
        // 831 obf: f._ddl
        field_8547: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_8556 !== undefined) {
            for (let var3 = 0; var3 < var2.field_8556; var3++) {
                var2.field_8552[arg1.field_8547 + var2.field_8547 + var3] = var2.field_8557;
            }
        }
    }
};
