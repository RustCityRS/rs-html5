// 831 obf: f.ffk.k
let field_9405: { cache: ArrayBuffer[]; available: number }[];
// 831 obf: f.ffk.o
let field_9406: number[];

// 831 obf: f.ffk.g
// 831 obf: f.ffk
export class ArrayBufferRecycler_ {
    private constructor() {}

    // 831 obf: f.ffk.a
    // 831 obf: f.ffk._bg
    static init(arg0: number[], arg1: number[]): void {
        field_9406 = arg0;
        field_9405 = new Array<{ cache: ArrayBuffer[]; available: number }>(field_9406.length);
        for (let var1 = 0; var1 < field_9406.length; var1++) {
            field_9405[var1] = {
                cache: new Array<ArrayBuffer>(arg1[var1]),
                available: 0
            };
        }
    }

    // 831 obf: f.ffk.l
    // 831 obf: f.ffk._hfl
    static method_6443(arg0: number): ArrayBuffer {
        if (field_9406 === undefined) {
            return new ArrayBuffer(arg0);
        }
        for (let var1 = 0; var1 < field_9406.length; var1++) {
            if (field_9406[var1] >= arg0) {
                const var2 = field_9405[var1];
                if (var2.available > 0) {
                    const var3 = var2.cache[--var2.available];
                    delete var2.cache[var2.available];
                    return var3;
                } else {
                    return new ArrayBuffer(field_9406[var1]);
                }
            }
        }
        throw new Error('2550 ' + arg0);
    }

    // 831 obf: f.ffk.j
    // 831 obf: f.ffk._hfm
    static method_6444(arg0: ArrayBuffer): undefined {
        if (field_9406 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < field_9406.length; var1++) {
            if (arg0.byteLength === field_9406[var1]) {
                const var2 = field_9405[var1];
                if (var2.available < var2.cache.length) {
                    var2.cache[var2.available++] = arg0;
                }
                return;
            }
        }
        throw new Error('2551 ' + arg0.byteLength);
    }
}
// 831 obf: f.ffk.b
let field_9408: unknown[] | null = null;
// 831 obf: f.ffk.d
let field_9409 = null;
// 831 obf: f.ffk.c
const field_9410 = 1e3;
// 831 obf: f.ffk.e
const field_9411 = 1001;

// 831 obf: f.ffk.i
const method_7091 = (arg0: unknown): void => {
    field_9409 = arg0;
};

// 831 obf: f.ffk.h
const method_7092 = (arg0: unknown): void => {
    if (field_9408 === null) {
        field_9408 = new Array<unknown>(1);
        field_9408[0] = arg0;
    } else {
        field_9408[field_9408.length] = arg0;
    }
};

// 831 obf: f.ffk.m
const method_7093 = (arg0: {
    // 831 obf: f.data
    data: { messageType: number; suppliedBuffers: { size: number; buffers: ArrayBuffer[] }[] };
}): void => {
    const var1 = arg0.data.messageType;
    if (var1 === field_9410) {
    } else if (var1 === field_9411) {
        const var2 = arg0.data.suppliedBuffers;
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3].size;
            for (let var5 = 0; var5 < field_9406.length; var5++) {
                if (var4 === field_9406[var5]) {
                    const var6 = field_9405[var5];
                    for (let var7 = 0; var7 < var2[var3].buffers.length; var7++) {
                        var6.cache[var6.available++] = var2[var3].buffers[var7];
                    }
                    break;
                }
            }
        }
    } else {
        throw new Error('2552 ' + var1);
    }
};

// 831 obf: f.ffk.n
const method_7094 = (): void => {};
