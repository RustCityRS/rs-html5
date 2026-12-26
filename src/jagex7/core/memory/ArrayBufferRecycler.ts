// Candidate method: _bg = init

// 855 obf: bootstrap.bjb.k
let field_4252: { cache: ArrayBuffer[]; available: number }[];
// 855 obf: bootstrap.bjb.q
let field_4253: number[];

// 855 obf: bootstrap.bjb.h
// 855 obf: bootstrap.bjb
export class ArrayBufferRecycler_ {
    private constructor() {}

    // 855 obf: bootstrap.bjb.a
    // 855 obf: bootstrap.bjb._bg
    static method_1(arg0: number[], arg1: number[]): void {
        field_4253 = arg0;
        field_4252 = new Array<{ cache: ArrayBuffer[]; available: number }>(field_4253.length);
        for (let var1 = 0; var1 < field_4253.length; var1++) {
            field_4252[var1] = {
                cache: new Array<ArrayBuffer>(arg1[var1]),
                available: 0
            };
        }
    }

    // 855 obf: bootstrap.bjb.n
    // 855 obf: bootstrap.bjb._exk
    static method_79(arg0: number): ArrayBuffer {
        if (field_4253 === undefined) {
            return new ArrayBuffer(arg0);
        }
        for (let var1 = 0; var1 < field_4253.length; var1++) {
            if (field_4253[var1] >= arg0) {
                const var2 = field_4252[var1];
                if (var2.available > 0) {
                    const var3 = var2.cache[--var2.available];
                    delete var2.cache[var2.available];
                    return var3;
                } else {
                    return new ArrayBuffer(field_4253[var1]);
                }
            }
        }
        throw new Error('948 ' + arg0);
    }

    // 855 obf: bootstrap.bjb.m
    // 855 obf: bootstrap.bjb._exm
    static method_80(arg0: ArrayBuffer): undefined {
        if (field_4253 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < field_4253.length; var1++) {
            if (arg0.byteLength === field_4253[var1]) {
                const var2 = field_4252[var1];
                if (var2.available < var2.cache.length) {
                    var2.cache[var2.available++] = arg0;
                }
                return;
            }
        }
        throw new Error('949 ' + arg0.byteLength);
    }
}
// 855 obf: bootstrap.bjb.b
let field_4255: unknown[] | null = null;
// 855 obf: bootstrap.bjb.d
let field_4256 = null;
// 855 obf: bootstrap.bjb.c
const field_4257 = 1e3;
// 855 obf: bootstrap.bjb.g
const field_4258 = 1001;

// 855 obf: bootstrap.bjb.j
const method_4036 = (arg0: unknown): void => {
    field_4256 = arg0;
};

// 855 obf: bootstrap.bjb.i
const method_4037 = (arg0: unknown): void => {
    if (field_4255 === null) {
        field_4255 = new Array<unknown>(1);
        field_4255[0] = arg0;
    } else {
        field_4255[field_4255.length] = arg0;
    }
};

// 855 obf: bootstrap.bjb.e
const method_4038 = (arg0: {
    // 855 obf: bootstrap.data
    data: { messageType: number; suppliedBuffers: { size: number; buffers: ArrayBuffer[] }[] };
}): void => {
    const var1 = arg0.data.messageType;
    if (var1 === field_4257) {
    } else if (var1 === field_4258) {
        const var2 = arg0.data.suppliedBuffers;
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3].size;
            for (let var5 = 0; var5 < field_4253.length; var5++) {
                if (var4 === field_4253[var5]) {
                    const var6 = field_4252[var5];
                    for (let var7 = 0; var7 < var2[var3].buffers.length; var7++) {
                        var6.cache[var6.available++] = var2[var3].buffers[var7];
                    }
                    break;
                }
            }
        }
    } else {
        throw new Error('950 ' + var1);
    }
};

// 855 obf: bootstrap.bjb.o
const method_4039 = (): void => {};
