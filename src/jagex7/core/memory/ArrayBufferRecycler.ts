// Candidate method: _bg = init

// 831 obf: bootstrap.baj.k
let field_4391: { cache: ArrayBuffer[]; available: number }[];
// 831 obf: bootstrap.baj.q
let field_4392: number[];

// 831 obf: bootstrap.baj.g
// 831 obf: bootstrap.baj
export class ArrayBufferRecycler_ {
    private constructor() {}

    // 831 obf: bootstrap.baj.a
    // 831 obf: bootstrap.baj._bg
    static method_21(arg0: number[], arg1: number[]): void {
        field_4392 = arg0;
        field_4391 = new Array<{ cache: ArrayBuffer[]; available: number }>(field_4392.length);
        for (let var1 = 0; var1 < field_4392.length; var1++) {
            field_4391[var1] = {
                cache: new Array<ArrayBuffer>(arg1[var1]),
                available: 0
            };
        }
    }

    // 831 obf: bootstrap.baj.m
    // 831 obf: bootstrap.baj._fbk
    static method_58(arg0: number): ArrayBuffer {
        if (field_4392 === undefined) {
            return new ArrayBuffer(arg0);
        }
        for (let var1 = 0; var1 < field_4392.length; var1++) {
            if (field_4392[var1] >= arg0) {
                const var2 = field_4391[var1];
                if (var2.available > 0) {
                    const var3 = var2.cache[--var2.available];
                    delete var2.cache[var2.available];
                    return var3;
                } else {
                    return new ArrayBuffer(field_4392[var1]);
                }
            }
        }
        throw new Error('157 ' + arg0);
    }

    // 831 obf: bootstrap.baj.j
    // 831 obf: bootstrap.baj._fbl
    static method_59(arg0: ArrayBuffer): undefined {
        if (field_4392 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < field_4392.length; var1++) {
            if (arg0.byteLength === field_4392[var1]) {
                const var2 = field_4391[var1];
                if (var2.available < var2.cache.length) {
                    var2.cache[var2.available++] = arg0;
                }
                return;
            }
        }
        throw new Error('158 ' + arg0.byteLength);
    }
}
// 831 obf: bootstrap.baj.b
let field_4394: unknown[] | null = null;
// 831 obf: bootstrap.baj.d
let field_4395 = null;
// 831 obf: bootstrap.baj.c
const field_4396 = 1e3;
// 831 obf: bootstrap.baj.e
const field_4397 = 1001;

// 831 obf: bootstrap.baj.i
const method_4046 = (arg0: unknown): void => {
    field_4395 = arg0;
};

// 831 obf: bootstrap.baj.h
const method_4047 = (arg0: unknown): void => {
    if (field_4394 === null) {
        field_4394 = new Array<unknown>(1);
        field_4394[0] = arg0;
    } else {
        field_4394[field_4394.length] = arg0;
    }
};

// 831 obf: bootstrap.baj.n
const method_4048 = (arg0: {
    // 831 obf: bootstrap.data
    data: { messageType: number; suppliedBuffers: { size: number; buffers: ArrayBuffer[] }[] };
}): void => {
    const var1 = arg0.data.messageType;
    if (var1 === field_4396) {
    } else if (var1 === field_4397) {
        const var2 = arg0.data.suppliedBuffers;
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3].size;
            for (let var5 = 0; var5 < field_4392.length; var5++) {
                if (var4 === field_4392[var5]) {
                    const var6 = field_4391[var5];
                    for (let var7 = 0; var7 < var2[var3].buffers.length; var7++) {
                        var6.cache[var6.available++] = var2[var3].buffers[var7];
                    }
                    break;
                }
            }
        }
    } else {
        throw new Error('159 ' + var1);
    }
};

// 831 obf: bootstrap.baj.o
const method_4049 = (): void => {};
