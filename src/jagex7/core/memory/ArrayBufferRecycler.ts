// Candidate method: _bf = init

// 858 obf: bootstrap.brs.m
let field_2720: { cache: ArrayBuffer[]; available: number }[];
// 858 obf: bootstrap.brs.q
let field_2721: number[];

// 858 obf: bootstrap.brs.i
// 858 obf: bootstrap.brs
export class ArrayBufferRecycler_ {
    private constructor() {}

    // 858 obf: bootstrap.brs.c
    // 858 obf: bootstrap.brs._bf
    static method_7(arg0: number[], arg1: number[]): void {
        field_2721 = arg0;
        field_2720 = new Array<{ cache: ArrayBuffer[]; available: number }>(field_2721.length);
        for (let var1 = 0; var1 < field_2721.length; var1++) {
            field_2720[var1] = {
                cache: new Array<ArrayBuffer>(arg1[var1]),
                available: 0
            };
        }
    }

    // 858 obf: bootstrap.brs.g
    // 858 obf: bootstrap.brs._exu
    static method_130(arg0: number): ArrayBuffer {
        if (field_2721 === undefined) {
            return new ArrayBuffer(arg0);
        }
        for (let var1 = 0; var1 < field_2721.length; var1++) {
            if (field_2721[var1] >= arg0) {
                const var2 = field_2720[var1];
                if (var2.available > 0) {
                    const var3 = var2.cache[--var2.available];
                    delete var2.cache[var2.available];
                    return var3;
                } else {
                    return new ArrayBuffer(field_2721[var1]);
                }
            }
        }
        throw new Error('1021 ' + arg0);
    }

    // 858 obf: bootstrap.brs.e
    // 858 obf: bootstrap.brs._exw
    static method_131(arg0: ArrayBuffer): undefined {
        if (field_2721 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < field_2721.length; var1++) {
            if (arg0.byteLength === field_2721[var1]) {
                const var2 = field_2720[var1];
                if (var2.available < var2.cache.length) {
                    var2.cache[var2.available++] = arg0;
                }
                return;
            }
        }
        throw new Error('1022 ' + arg0.byteLength);
    }
}
// 858 obf: bootstrap.brs.a
let field_2723: unknown[] | null = null;
// 858 obf: bootstrap.brs.d
let field_2724 = null;
// 858 obf: bootstrap.brs.b
const field_2725 = 1e3;
// 858 obf: bootstrap.brs.h
const field_2726 = 1001;

// 858 obf: bootstrap.brs.k
const method_2916 = (arg0: unknown): void => {
    field_2724 = arg0;
};

// 858 obf: bootstrap.brs.j
const method_2917 = (arg0: unknown): void => {
    if (field_2723 === null) {
        field_2723 = new Array<unknown>(1);
        field_2723[0] = arg0;
    } else {
        field_2723[field_2723.length] = arg0;
    }
};

// 858 obf: bootstrap.brs.n
const method_2918 = (arg0: {
    // 858 obf: bootstrap.data
    data: { messageType: number; suppliedBuffers: { size: number; buffers: ArrayBuffer[] }[] };
}): void => {
    const var1 = arg0.data.messageType;
    if (var1 === field_2725) {
    } else if (var1 === field_2726) {
        const var2 = arg0.data.suppliedBuffers;
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3].size;
            for (let var5 = 0; var5 < field_2721.length; var5++) {
                if (var4 === field_2721[var5]) {
                    const var6 = field_2720[var5];
                    for (let var7 = 0; var7 < var2[var3].buffers.length; var7++) {
                        var6.cache[var6.available++] = var2[var3].buffers[var7];
                    }
                    break;
                }
            }
        }
    } else {
        throw new Error('1023 ' + var1);
    }
};

// 858 obf: bootstrap.brs.o
const method_2919 = (): void => {};
