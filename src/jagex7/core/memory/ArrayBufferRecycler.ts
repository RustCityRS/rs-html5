// Candidate method: _bg = init

// 822 obf: bootstrap.baf.j
let field_4373: { cache: ArrayBuffer[]; available: number }[];
// 822 obf: bootstrap.baf.q
let field_4374: number[];

// 822 obf: bootstrap.baf.g
// 822 obf: bootstrap.baf
export class ArrayBufferRecycler_ {
    private constructor() {}

    // 822 obf: bootstrap.baf.a
    // 822 obf: bootstrap.baf._bg
    static method_1(arg0: number[], arg1: number[]): void {
        field_4374 = arg0;
        field_4373 = new Array<{ cache: ArrayBuffer[]; available: number }>(field_4374.length);
        for (let var1 = 0; var1 < field_4374.length; var1++) {
            field_4373[var1] = {
                cache: new Array<ArrayBuffer>(arg1[var1]),
                available: 0
            };
        }
    }

    // 822 obf: bootstrap.baf.n
    // 822 obf: bootstrap.baf._fbf
    static method_142(arg0: number): ArrayBuffer {
        if (field_4374 === undefined) {
            return new ArrayBuffer(arg0);
        }
        for (let var1 = 0; var1 < field_4374.length; var1++) {
            if (field_4374[var1] >= arg0) {
                const var2 = field_4373[var1];
                if (var2.available > 0) {
                    const var3 = var2.cache[--var2.available];
                    delete var2.cache[var2.available];
                    return var3;
                } else {
                    return new ArrayBuffer(field_4374[var1]);
                }
            }
        }
        throw new Error('894 ' + arg0);
    }

    // 822 obf: bootstrap.baf.k
    // 822 obf: bootstrap.baf._fbh
    static method_143(arg0: ArrayBuffer): undefined {
        if (field_4374 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < field_4374.length; var1++) {
            if (arg0.byteLength === field_4374[var1]) {
                const var2 = field_4373[var1];
                if (var2.available < var2.cache.length) {
                    var2.cache[var2.available++] = arg0;
                }
                return;
            }
        }
        throw new Error('895 ' + arg0.byteLength);
    }
}
// 822 obf: bootstrap.baf.b
let field_4376: unknown[] | null = null;
// 822 obf: bootstrap.baf.d
let field_4377 = null;
// 822 obf: bootstrap.baf.c
const field_4378 = 1e3;
// 822 obf: bootstrap.baf.e
const field_4379 = 1001;

// 822 obf: bootstrap.baf.i
const method_4061 = (arg0: unknown): void => {
    field_4377 = arg0;
};

// 822 obf: bootstrap.baf.h
const method_4062 = (arg0: unknown): void => {
    if (field_4376 === null) {
        field_4376 = new Array<unknown>(1);
        field_4376[0] = arg0;
    } else {
        field_4376[field_4376.length] = arg0;
    }
};

// 822 obf: bootstrap.baf.m
const method_4063 = (arg0: {
    // 822 obf: bootstrap.data
    data: { messageType: number; suppliedBuffers: { size: number; buffers: ArrayBuffer[] }[] };
}): void => {
    const var1 = arg0.data.messageType;
    if (var1 === field_4378) {
    } else if (var1 === field_4379) {
        const var2 = arg0.data.suppliedBuffers;
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3].size;
            for (let var5 = 0; var5 < field_4374.length; var5++) {
                if (var4 === field_4374[var5]) {
                    const var6 = field_4373[var5];
                    for (let var7 = 0; var7 < var2[var3].buffers.length; var7++) {
                        var6.cache[var6.available++] = var2[var3].buffers[var7];
                    }
                    break;
                }
            }
        }
    } else {
        throw new Error('896 ' + var1);
    }
};

// 822 obf: bootstrap.baf.o
const method_4064 = (): void => {};
