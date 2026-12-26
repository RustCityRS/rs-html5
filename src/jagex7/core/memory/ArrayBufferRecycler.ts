// Candidate method: _bi = init

// 789 obf: bootstrap.bfh.i
let field_4370: { cache: ArrayBuffer[]; available: number }[];
// 789 obf: bootstrap.bfh.o
let field_4371: number[];

// 789 obf: bootstrap.bfh.f
// 789 obf: bootstrap.bfh
export class ArrayBufferRecycler_ {
    private constructor() {}

    // 789 obf: bootstrap.bfh.n
    // 789 obf: bootstrap.bfh._bi
    static method_27(arg0: number[], arg1: number[]): void {
        field_4371 = arg0;
        field_4370 = new Array<{ cache: ArrayBuffer[]; available: number }>(field_4371.length);
        for (let var1 = 0; var1 < field_4371.length; var1++) {
            field_4370[var1] = {
                cache: new Array<ArrayBuffer>(arg1[var1]),
                available: 0
            };
        }
    }

    // 789 obf: bootstrap.bfh.k
    // 789 obf: bootstrap.bfh._exm
    static method_169(arg0: number): ArrayBuffer {
        if (field_4371 === undefined) {
            return new ArrayBuffer(arg0);
        }
        for (let var1 = 0; var1 < field_4371.length; var1++) {
            if (field_4371[var1] >= arg0) {
                const var2 = field_4370[var1];
                if (var2.available > 0) {
                    const var3 = var2.cache[--var2.available];
                    delete var2.cache[var2.available];
                    return var3;
                } else {
                    return new ArrayBuffer(field_4371[var1]);
                }
            }
        }
        throw new Error('590 ' + arg0);
    }

    // 789 obf: bootstrap.bfh.j
    // 789 obf: bootstrap.bfh._exo
    static method_170(arg0: ArrayBuffer): undefined {
        if (field_4371 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < field_4371.length; var1++) {
            if (arg0.byteLength === field_4371[var1]) {
                const var2 = field_4370[var1];
                if (var2.available < var2.cache.length) {
                    var2.cache[var2.available++] = arg0;
                }
                return;
            }
        }
        throw new Error('591 ' + arg0.byteLength);
    }
}
// 789 obf: bootstrap.bfh.a
let field_4373: unknown[] | null = null;
// 789 obf: bootstrap.bfh.c
let field_4374 = null;
// 789 obf: bootstrap.bfh.b
const field_4375 = 1e3;
// 789 obf: bootstrap.bfh.e
const field_4376 = 1001;

// 789 obf: bootstrap.bfh.h
const method_3990 = (arg0: unknown): void => {
    field_4374 = arg0;
};

// 789 obf: bootstrap.bfh.g
const method_3991 = (arg0: unknown): void => {
    if (field_4373 === null) {
        field_4373 = new Array<unknown>(1);
        field_4373[0] = arg0;
    } else {
        field_4373[field_4373.length] = arg0;
    }
};

// 789 obf: bootstrap.bfh.d
const method_3992 = (arg0: {
    // 789 obf: bootstrap.data
    data: { messageType: number; suppliedBuffers: { size: number; buffers: ArrayBuffer[] }[] };
}): void => {
    const var1 = arg0.data.messageType;
    if (var1 === field_4375) {
    } else if (var1 === field_4376) {
        const var2 = arg0.data.suppliedBuffers;
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3].size;
            for (let var5 = 0; var5 < field_4371.length; var5++) {
                if (var4 === field_4371[var5]) {
                    const var6 = field_4370[var5];
                    for (let var7 = 0; var7 < var2[var3].buffers.length; var7++) {
                        var6.cache[var6.available++] = var2[var3].buffers[var7];
                    }
                    break;
                }
            }
        }
    } else {
        throw new Error('592 ' + var1);
    }
};

// 789 obf: bootstrap.bfh.m
const method_3993 = (): void => {};
