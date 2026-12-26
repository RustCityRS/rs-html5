// Candidate method: _bg = init

// 854 obf: bootstrap.bfe.n
let field_4490: { cache: ArrayBuffer[]; available: number }[];
// 854 obf: bootstrap.bfe.q
let field_4491: number[];

// 854 obf: bootstrap.bfe.h
// 854 obf: bootstrap.bfe
export class ArrayBufferRecycler_ {
    private constructor() {}

    // 854 obf: bootstrap.bfe.a
    // 854 obf: bootstrap.bfe._bg
    static method_1(arg0: number[], arg1: number[]): void {
        field_4491 = arg0;
        field_4490 = new Array<{ cache: ArrayBuffer[]; available: number }>(field_4491.length);
        for (let var1 = 0; var1 < field_4491.length; var1++) {
            field_4490[var1] = {
                cache: new Array<ArrayBuffer>(arg1[var1]),
                available: 0
            };
        }
    }

    // 854 obf: bootstrap.bfe.m
    // 854 obf: bootstrap.bfe._eyh
    static method_303(arg0: number): ArrayBuffer {
        if (field_4491 === undefined) {
            return new ArrayBuffer(arg0);
        }
        for (let var1 = 0; var1 < field_4491.length; var1++) {
            if (field_4491[var1] >= arg0) {
                const var2 = field_4490[var1];
                if (var2.available > 0) {
                    const var3 = var2.cache[--var2.available];
                    delete var2.cache[var2.available];
                    return var3;
                } else {
                    return new ArrayBuffer(field_4491[var1]);
                }
            }
        }
        throw new Error('1157 ' + arg0);
    }

    // 854 obf: bootstrap.bfe.k
    // 854 obf: bootstrap.bfe._eyj
    static method_304(arg0: ArrayBuffer): undefined {
        if (field_4491 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < field_4491.length; var1++) {
            if (arg0.byteLength === field_4491[var1]) {
                const var2 = field_4490[var1];
                if (var2.available < var2.cache.length) {
                    var2.cache[var2.available++] = arg0;
                }
                return;
            }
        }
        throw new Error('1158 ' + arg0.byteLength);
    }
}
// 854 obf: bootstrap.bfe.b
let field_4493: unknown[] | null = null;
// 854 obf: bootstrap.bfe.d
let field_4494 = null;
// 854 obf: bootstrap.bfe.c
const field_4495 = 1e3;
// 854 obf: bootstrap.bfe.g
const field_4496 = 1001;

// 854 obf: bootstrap.bfe.j
const method_4197 = (arg0: unknown): void => {
    field_4494 = arg0;
};

// 854 obf: bootstrap.bfe.i
const method_4198 = (arg0: unknown): void => {
    if (field_4493 === null) {
        field_4493 = new Array<unknown>(1);
        field_4493[0] = arg0;
    } else {
        field_4493[field_4493.length] = arg0;
    }
};

// 854 obf: bootstrap.bfe.e
const method_4199 = (arg0: {
    // 854 obf: bootstrap.data
    data: { messageType: number; suppliedBuffers: { size: number; buffers: ArrayBuffer[] }[] };
}): void => {
    const var1 = arg0.data.messageType;
    if (var1 === field_4495) {
    } else if (var1 === field_4496) {
        const var2 = arg0.data.suppliedBuffers;
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3].size;
            for (let var5 = 0; var5 < field_4491.length; var5++) {
                if (var4 === field_4491[var5]) {
                    const var6 = field_4490[var5];
                    for (let var7 = 0; var7 < var2[var3].buffers.length; var7++) {
                        var6.cache[var6.available++] = var2[var3].buffers[var7];
                    }
                    break;
                }
            }
        }
    } else {
        throw new Error('1159 ' + var1);
    }
};

// 854 obf: bootstrap.bfe.o
const method_4200 = (): void => {};
