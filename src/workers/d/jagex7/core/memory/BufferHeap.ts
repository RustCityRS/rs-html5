// 858 obf: d.ccj.p
const field_5397 = false;
// 858 obf: d.ccj._dcf
const field_5398 = {
    // 858 obf: d.ccj._dch
    field_5365: Float32Array
};
// 858 obf: d.ccj._dcj
const field_5399 = {
    // 858 obf: d.ccj._dch
    field_5365: Int32Array
};
// 858 obf: d.ccj._dcl
const field_5400 = {
    // 858 obf: d.ccj._dch
    field_5365: Uint32Array
};

// 858 obf: d.ccj.f
// 858 obf: d.ccj
export class BufferHeap {
    private constructor() {}

    // 858 obf: d.ccj._dcf
    static readonly field_5364: { field_5365: unknown } = field_5398;

    // 858 obf: d.ccj._dcj
    static readonly field_5366: { field_5365: unknown } = field_5399;

    // 858 obf: d.ccj._dcl
    static readonly field_5367: { field_5365: unknown } = field_5400;

    // 858 obf: d.ccj._dcm
    static FLOAT32_MIN: number = -3.4 * Math.pow(10, 38);

    // 858 obf: d.ccj._dco
    static FLOAT32_MAX: number = 3.4 * Math.pow(10, 38);

    // 858 obf: d.ccj._dcq
    static readonly INT32_MAX: number = 0x7fffffff;

    // 858 obf: d.ccj._dcr
    static readonly INT32_MIN: number = -0x80000000;

    // 858 obf: d.ccj._dcs
    static readonly UINT32_MAX: number = 0xffffffff;

    // 858 obf: d.ccj._dcu
    static readonly UINT32_MIN: number = 0;

    // 858 obf: d.ccj._dcw
    static readonly BOOLEAN_TRUE: number = 1;

    // 858 obf: d.ccj.BOOLEAN_FALSE
    static BOOLEAN_FALSE: unknown;

    // 858 obf: d.ccj._dcy
    static field_5368: ArrayBuffer | undefined;

    // 858 obf: d.ccj._dcz
    static field_5369: Float32Array | undefined;

    // 858 obf: d.ccj._dda
    static field_5370: Int32Array | undefined;

    // 858 obf: d.ccj._ddb
    static field_5371: Uint32Array | undefined;

    // 858 obf: d.ccj._bg
    static init: (arg0: number) => void;

    // 858 obf: d.ccj._ddh
    static method_4231: (arg0: number) => { field_5363: number };

    // 858 obf: d.ccj._ddr
    static destruct: (arg0: {
        // 858 obf: d._ji
        poolSize: boolean;
    }) => void;

    // 858 obf: d.ccj._dds
    static method_4232: (
        arg0: { field_5363: number; field_5372: number; type: unknown; field_5368: Float32Array | Int32Array | Uint32Array | undefined }[],
        arg1?: {
            // 858 obf: d._dee
            field_5362: number;
        }
    ) => number;

    // 858 obf: d.ccj._ddu
    static method_4233: (
        arg0: { field_5372: number; field_5368: unknown[]; field_5363: number; field_5373: unknown }[],
        arg1: {
            // 858 obf: d._ddl
            field_5363: number;
        }
    ) => void;

    // 858 obf: d.ccj._ddy
    static method_4234: (
        arg0: {
            field_5374: number;
            field_5375: number;
            field_5376: number;
            type: unknown;
            field_5368: Float32Array | Int32Array | Uint32Array | undefined;
        }[]
    ) => void;

    // 858 obf: d.ccj._deg
    static method_4235: (arg0: number, arg1: { field_5372: number; field_5363: number }[]) => { field_5363: number };

    // 858 obf: d.ccj._dej
    static method_4236: (
        arg0: { field_5372: number; field_5368: unknown[]; field_5363: number; field_5373: unknown }[],
        arg1: {
            // 858 obf: d._ddl
            field_5363: number;
        }
    ) => void;
}

BufferHeap.BOOLEAN_FALSE;
// 858 obf: d.ccj.d
const field_5401 = 16777216;
// 858 obf: d.ccj.i
const field_5402 = new Uint32Array([32, 64, 128, 256, 1024, 4096, 16384, 65536, 1048576, field_5401]);
// 858 obf: d.ccj.e
const field_5403 = 524288;
// 858 obf: d.ccj.k
let field_5404: number;
// 858 obf: d.ccj._dcy
let field_5405: ArrayBuffer | undefined = (BufferHeap.field_5368 = undefined);
// 858 obf: d.ccj.j
let field_5406 = 0;
// 858 obf: d.ccj._dcz
let field_5407: Float32Array | undefined = (BufferHeap.field_5369 = undefined);
// 858 obf: d.ccj._dda
let field_5408: Int32Array | undefined = (BufferHeap.field_5370 = undefined);
// 858 obf: d.ccj._ddb
let field_5409: Uint32Array | undefined = (BufferHeap.field_5371 = undefined);
// 858 obf: d.ccj.g
const field_5410 = new Array<{
    field_5377: number;
    field_5378: { field_5379: number; field_5363: number; poolSize: boolean }[];
    field_5380: number;
}>(field_5402.length);

// 858 obf: d.ccj._bg
BufferHeap.init = (arg0: number): void => {
    field_5404 = arg0;
    field_5405 = BufferHeap.field_5368 = new ArrayBuffer(field_5404);
    field_5407 = BufferHeap.field_5369 = new Float32Array(field_5405);
    field_5408 = BufferHeap.field_5370 = new Int32Array(field_5405);
    field_5409 = BufferHeap.field_5371 = new Uint32Array(field_5405);
    for (let var1 = 0; var1 < field_5402.length; var1++) {
        let var2 = field_5403 / field_5402[var1];
        if (var2 < 1) {
            var2 = 1;
        }
        field_5410[var1] = {
            field_5377: field_5402[var1],
            field_5378: new Array<{ field_5379: number; field_5363: number; poolSize: boolean }>(var2),
            field_5380: 0
        };
    }
    const var3 = new Float32Array(2);
    var3[0] = BufferHeap.FLOAT32_MIN;
    var3[1] = BufferHeap.FLOAT32_MAX;
    BufferHeap.FLOAT32_MIN = var3[0];
    BufferHeap.FLOAT32_MAX = var3[1];
};

// 858 obf: d.ccj._ddh
BufferHeap.method_4231 = (arg0: number) => {
    if (arg0 > field_5401) {
        throw new Error('892 ' + arg0);
    }
    if (arg0 + field_5406 > field_5404) {
        throw new Error('893 ');
    }
    let var1 = 0;
    let var2 = field_5402[var1];
    while (var2 < arg0) {
        var2 = field_5402[++var1];
    }
    const var3 = field_5410[var1];
    if (var3.field_5380 === var3.field_5378.length) {
        let var4 = field_5403 / var2;
        if (var4 < 1) {
            var4 = 1;
        }
        var3.field_5378 = (
            var3.field_5378.concat as ((arg0: unknown[]) => { field_5379: number; field_5363: number; poolSize: boolean }[]) &
                typeof var3.field_5378.concat
        )(new Array<unknown>(var4));
    }
    const var5 = (var3.field_5378[var3.field_5380++] = {
        field_5379: var2,
        field_5363: field_5406 / 4,
        poolSize: true
    });
    field_5406 += var2;
    return var5;
};
// 858 obf: d.ccj.h
const method_4243 = BufferHeap.method_4231;

// 858 obf: d.ccj._ddr
BufferHeap.destruct = (arg0: {
    // 858 obf: d._ji
    poolSize: boolean;
}): void => {
    arg0.poolSize = false;
};

// 858 obf: d.ccj._dds
BufferHeap.method_4232 = (
    arg0: { field_5363: number; field_5372: number; type: unknown; field_5368: Float32Array | Int32Array | Uint32Array | undefined }[],
    arg1?: {
        // 858 obf: d._dee
        field_5362: number;
    }
): number => {
    let var1 = 0;
    if (arg1 !== undefined) {
        var1 += 4;
        var1 += arg1.field_5362 * 8;
    }
    let var2 = var1;
    for (const var3 in arg0) {
        const var4 = arg0[var3];
        var4.field_5363 = var2 / 4;
        if (var4.field_5372 === undefined) {
            var2 += 4;
        } else {
            var2 += var4.field_5372 * 4;
        }
        if (var4.type === field_5398) {
            var4.field_5368 = field_5407;
        } else if (var4.type === field_5399) {
            var4.field_5368 = field_5408;
        } else if (var4.type === field_5400) {
            var4.field_5368 = field_5409;
        }
    }
    return var2;
};

// 858 obf: d.ccj._ddu
BufferHeap.method_4233 = (
    arg0: { field_5372: number; field_5368: unknown[]; field_5363: number; field_5373: unknown }[],
    arg1: {
        // 858 obf: d._ddl
        field_5363: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_5372 === undefined) {
            var2.field_5368[arg1.field_5363 + var2.field_5363] = var2.field_5373;
        } else {
            for (let var3 = 0; var3 < var2.field_5372; var3++) {
                var2.field_5368[arg1.field_5363 + var2.field_5363 + var3] = var2.field_5373;
            }
        }
    }
};

// 858 obf: d.ccj._ddy
BufferHeap.method_4234 = (
    arg0: {
        field_5374: number;
        field_5375: number;
        field_5376: number;
        type: unknown;
        field_5368: Float32Array | Int32Array | Uint32Array | undefined;
    }[]
): void => {
    let var1 = 0;
    for (const var2 in arg0) {
        const var3 = arg0[var2];
        var3.field_5374 = var1++;
        var3.field_5375 = 1 + 2 * var3.field_5374;
        var3.field_5376 = 1 + 2 * var3.field_5374 + 1;
        if (var3.type === field_5398) {
            var3.field_5368 = field_5407;
        } else if (var3.type === field_5399) {
            var3.field_5368 = field_5408;
        } else if (var3.type === field_5400) {
            var3.field_5368 = field_5409;
        }
    }
    (arg0 as typeof arg0 & { field_5362: number }).field_5362 = var1;
};

// 858 obf: d.ccj._deg
BufferHeap.method_4235 = (arg0: number, arg1: { field_5372: number; field_5363: number }[]) => {
    let var1: string;

    let var2 = arg0;
    for (var1 in arg1) {
        const var3: {
            // 858 obf: d._dei
            field_5372: number;
            // 858 obf: d._ddl
            field_5363: number;
        } = arg1[var1];
        if (var3.field_5372 !== undefined) {
            var3.field_5363 = var2 / 4;
            var2 += var3.field_5372 * 4;
        }
    }
    const var4 = method_4243(var2);
    field_5409![var4.field_5363] = (arg1 as typeof arg1 & { field_5362: number }).field_5362;
    let var5 = 0;
    for (var1 in arg1) {
        const var6: {
            // 858 obf: d._dei
            field_5372: number;
            // 858 obf: d._ddl
            field_5363: number;
        } = arg1[var1];
        if (var6.field_5372 !== undefined) {
            field_5409![var4.field_5363 + 1 + var5 * 2] = var6.field_5363;
            field_5409![var4.field_5363 + 1 + var5 * 2 + 1] = var6.field_5372;
            var5++;
        }
    }
    return var4;
};

// 858 obf: d.ccj._dej
BufferHeap.method_4236 = (
    arg0: { field_5372: number; field_5368: unknown[]; field_5363: number; field_5373: unknown }[],
    arg1: {
        // 858 obf: d._ddl
        field_5363: number;
    }
): void => {
    for (const var1 in arg0) {
        const var2 = arg0[var1];
        if (var2.field_5372 !== undefined) {
            for (let var3 = 0; var3 < var2.field_5372; var3++) {
                var2.field_5368[arg1.field_5363 + var2.field_5363 + var3] = var2.field_5373;
            }
        }
    }
};
