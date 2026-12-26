// 789 obf: f.elo.q
const field_9019 = false;
// 789 obf: f.elo._dcf
const field_9020 = {
    // 789 obf: f.elo._dch
    field_8278: Float32Array
};
// 789 obf: f.elo._dcj
const field_9021 = {
    // 789 obf: f.elo._dch
    field_8278: Int32Array
};
// 789 obf: f.elo._dcl
const field_9022 = {
    // 789 obf: f.elo._dch
    field_8278: Uint32Array
};

// 789 obf: f.elo.g
// 789 obf: f.elo
export class BufferHeap {
    private constructor() {}

    // 789 obf: f.elo._dcf
    static readonly field_8277: { field_8278: unknown } = field_9020;

    // 789 obf: f.elo._dcj
    static readonly field_8279: { field_8278: unknown } = field_9021;

    // 789 obf: f.elo._dcl
    static readonly field_8280: { field_8278: unknown } = field_9022;

    // 789 obf: f.elo._dcm
    static FLOAT32_MIN: number = -3.4 * Math.pow(10, 38);

    // 789 obf: f.elo._dco
    static FLOAT32_MAX: number = 3.4 * Math.pow(10, 38);

    // 789 obf: f.elo._dcq
    static readonly INT32_MAX: number = 0x7fffffff;

    // 789 obf: f.elo._dcr
    static readonly INT32_MIN: number = -0x80000000;

    // 789 obf: f.elo._dcs
    static readonly UINT32_MAX: number = 0xffffffff;

    // 789 obf: f.elo._dcu
    static readonly UINT32_MIN: number = 0;

    // 789 obf: f.elo._dcw
    static readonly BOOLEAN_TRUE: number = 1;

    // 789 obf: f.elo.BOOLEAN_FALSE
    static BOOLEAN_FALSE: unknown;

    // 789 obf: f.elo._dcy
    static field_8281: ArrayBuffer | undefined;

    // 789 obf: f.elo._dcz
    static field_8282: Float32Array | undefined;

    // 789 obf: f.elo._dda
    static field_8283: Int32Array | undefined;

    // 789 obf: f.elo._ddb
    static field_8284: Uint32Array | undefined;

    // 789 obf: f.elo._bg
    static init: (arg0: number) => void;

    // 789 obf: f.elo._ddh
    static method_6255: (arg0: number) => { field_8276: number };

    // 789 obf: f.elo._ddr
    static destruct: (arg0: {
        // 789 obf: f._ji
        poolSize: boolean;
    }) => void;

    // 789 obf: f.elo._dds
    static method_6256: (
        arg0: { field_8276: number; field_8285: number; type: unknown; field_8281: Float32Array | Int32Array | Uint32Array | undefined }[],
        arg1?: {
            // 789 obf: f._dee
            field_8275: number;
        }
    ) => number;

    // 789 obf: f.elo._ddu
    static method_6257: (
        arg0: { field_8285: number; field_8281: unknown[]; field_8276: number; field_8286: unknown }[],
        arg1: {
            // 789 obf: f._ddl
            field_8276: number;
        }
    ) => void;

    // 789 obf: f.elo._ddy
    static method_6258: (
        arg0: {
            field_8287: number;
            field_8288: number;
            field_8289: number;
            type: unknown;
            field_8281: Float32Array | Int32Array | Uint32Array | undefined;
        }[]
    ) => void;

    // 789 obf: f.elo._deg
    static method_6259: (arg0: number, arg1: { field_8285: number; field_8276: number }[]) => { field_8276: number };

    // 789 obf: f.elo._dej
    static method_6260: (
        arg0: { field_8285: number; field_8281: unknown[]; field_8276: number; field_8286: unknown }[],
        arg1: {
            // 789 obf: f._ddl
            field_8276: number;
        }
    ) => void;
}

BufferHeap.BOOLEAN_FALSE;
// 789 obf: f.elo.d
const field_9023 = 16777216;
// 789 obf: f.elo.j
const field_9024 = new Uint32Array([32, 64, 128, 256, 1024, 4096, 16384, 65536, 1048576, field_9023]);
// 789 obf: f.elo.e
const field_9025 = 524288;
// 789 obf: f.elo.l
let field_9026: number;
// 789 obf: f.elo._dcy
let field_9027: ArrayBuffer | undefined = (BufferHeap.field_8281 = undefined);
// 789 obf: f.elo.k
let field_9028 = 0;
// 789 obf: f.elo._dcz
let field_9029: Float32Array | undefined = (BufferHeap.field_8282 = undefined);
// 789 obf: f.elo._dda
let field_9030: Int32Array | undefined = (BufferHeap.field_8283 = undefined);
// 789 obf: f.elo._ddb
let field_9031: Uint32Array | undefined = (BufferHeap.field_8284 = undefined);
// 789 obf: f.elo.h
const field_9032 = new Array<{
    field_8290: number;
    field_8291: { field_8292: number; field_8276: number; poolSize: boolean }[];
    field_8293: number;
}>(field_9024.length);

// 789 obf: f.elo._bg
BufferHeap.init = (arg0: number): void => {
    field_9026 = arg0;
    field_9027 = BufferHeap.field_8281 = new ArrayBuffer(field_9026);
    field_9029 = BufferHeap.field_8282 = new Float32Array(field_9027);
    field_9030 = BufferHeap.field_8283 = new Int32Array(field_9027);
    field_9031 = BufferHeap.field_8284 = new Uint32Array(field_9027);
    for (let var1 = 0; var1 < field_9024.length; var1++) {
        let var2 = field_9025 / field_9024[var1];
        if (var2 < 1) {
            var2 = 1;
        }
        field_9032[var1] = {
            field_8290: field_9024[var1],
            field_8291: new Array<{ field_8292: number; field_8276: number; poolSize: boolean }>(var2),
            field_8293: 0
        };
    }
    const var3 = new Float32Array(2);
    var3[0] = BufferHeap.FLOAT32_MIN;
    var3[1] = BufferHeap.FLOAT32_MAX;
    BufferHeap.FLOAT32_MIN = var3[0];
    BufferHeap.FLOAT32_MAX = var3[1];
};

// 789 obf: f.elo._ddh
BufferHeap.method_6255 = (arg0: number) => {
    if (arg0 > field_9023) {
        throw new Error('2340 ' + arg0);
    }
    if (arg0 + field_9028 > field_9026) {
        throw new Error('2341 ');
    }
    let var1 = 0;
    let var2 = field_9024[var1];
    while (var2 < arg0) {
        var2 = field_9024[++var1];
    }
    const var3 = field_9032[var1];
    if (var3.field_8293 === var3.field_8291.length) {
        let var4 = field_9025 / var2;
        if (var4 < 1) {
            var4 = 1;
        }
        var3.field_8291 = (
            var3.field_8291.concat as ((arg0: unknown[]) => { field_8292: number; field_8276: number; poolSize: boolean }[]) &
                typeof var3.field_8291.concat
        )(new Array<unknown>(var4));
    }
    const var5 = (var3.field_8291[var3.field_8293++] = {
        field_8292: var2,
        field_8276: field_9028 / 4,
        poolSize: true
    });
    field_9028 += var2;
    return var5;
};
// 789 obf: f.elo.i
const method_6868 = BufferHeap.method_6255;

// 789 obf: f.elo._ddr
BufferHeap.destruct = (arg0: {
    // 789 obf: f._ji
    poolSize: boolean;
}): void => {
    arg0.poolSize = false;
};

// 789 obf: f.elo._dds
BufferHeap.method_6256 = (
    arg0: { field_8276: number; field_8285: number; type: unknown; field_8281: Float32Array | Int32Array | Uint32Array | undefined }[],
    arg1?: {
        // 789 obf: f._dee
        field_8275: number;
    }
): number => {
    let var1 = 0;
    if (arg1 !== undefined) {
        var1 += 4;
        var1 += arg1.field_8275 * 8;
    }
    let var2 = var1;
    for (const var3 in arg0) {
        const var4 = arg0[var3];
        var4.field_8276 = var2 / 4;
        if (var4.field_8285 === undefined) {
            var2 += 4;
        } else {
            var2 += var4.field_8285 * 4;
        }
        if (var4.type === field_9020) {
            var4.field_8281 = field_9029;
        } else if (var4.type === field_9021) {
            var4.field_8281 = field_9030;
        } else if (var4.type === field_9022) {
            var4.field_8281 = field_9031;
        }
    }
    return var2;
};

// 789 obf: f.elo._ddu
BufferHeap.method_6257 = (
    arg0: { field_8285: number; field_8281: unknown[]; field_8276: number; field_8286: unknown }[],
    arg1: {
        // 789 obf: f._ddl
        field_8276: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_8285 === undefined) {
            var2.field_8281[arg1.field_8276 + var2.field_8276] = var2.field_8286;
        } else {
            for (let var3 = 0; var3 < var2.field_8285; var3++) {
                var2.field_8281[arg1.field_8276 + var2.field_8276 + var3] = var2.field_8286;
            }
        }
    }
};

// 789 obf: f.elo._ddy
BufferHeap.method_6258 = (
    arg0: {
        field_8287: number;
        field_8288: number;
        field_8289: number;
        type: unknown;
        field_8281: Float32Array | Int32Array | Uint32Array | undefined;
    }[]
): void => {
    let var1 = 0;
    for (const var2 in arg0) {
        const var3 = arg0[var2];
        var3.field_8287 = var1++;
        var3.field_8288 = 1 + 2 * var3.field_8287;
        var3.field_8289 = 1 + 2 * var3.field_8287 + 1;
        if (var3.type === field_9020) {
            var3.field_8281 = field_9029;
        } else if (var3.type === field_9021) {
            var3.field_8281 = field_9030;
        } else if (var3.type === field_9022) {
            var3.field_8281 = field_9031;
        }
    }
    (arg0 as typeof arg0 & { field_8275: number }).field_8275 = var1;
};

// 789 obf: f.elo._deg
BufferHeap.method_6259 = (arg0: number, arg1: { field_8285: number; field_8276: number }[]) => {
    let var1: string;

    let var2 = arg0;
    for (var1 in arg1) {
        const var3: {
            // 789 obf: f._dei
            field_8285: number;
            // 789 obf: f._ddl
            field_8276: number;
        } = arg1[var1];
        if (var3.field_8285 !== undefined) {
            var3.field_8276 = var2 / 4;
            var2 += var3.field_8285 * 4;
        }
    }
    const var4 = method_6868(var2);
    field_9031![var4.field_8276] = (arg1 as typeof arg1 & { field_8275: number }).field_8275;
    let var5 = 0;
    for (var1 in arg1) {
        const var6: {
            // 789 obf: f._dei
            field_8285: number;
            // 789 obf: f._ddl
            field_8276: number;
        } = arg1[var1];
        if (var6.field_8285 !== undefined) {
            field_9031![var4.field_8276 + 1 + var5 * 2] = var6.field_8276;
            field_9031![var4.field_8276 + 1 + var5 * 2 + 1] = var6.field_8285;
            var5++;
        }
    }
    return var4;
};

// 789 obf: f.elo._dej
BufferHeap.method_6260 = (
    arg0: { field_8285: number; field_8281: unknown[]; field_8276: number; field_8286: unknown }[],
    arg1: {
        // 789 obf: f._ddl
        field_8276: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_8285 !== undefined) {
            for (let var3 = 0; var3 < var2.field_8285; var3++) {
                var2.field_8281[arg1.field_8276 + var2.field_8276 + var3] = var2.field_8286;
            }
        }
    }
};
