// 858 obf: f.edg.k
let field_6197: { cache: ArrayBuffer[]; available: number }[];
// 858 obf: f.edg.o
let field_6198: number[];

// 858 obf: f.edg.g
// 858 obf: f.edg
export class ArrayBufferRecycler_ {
    private constructor() {}

    // 858 obf: f.edg.a
    // 858 obf: f.edg._bg
    static init(arg0: number[], arg1: number[]): void {
        field_6198 = arg0;
        field_6197 = new Array<{ cache: ArrayBuffer[]; available: number }>(field_6198.length);
        for (let var1 = 0; var1 < field_6198.length; var1++) {
            field_6197[var1] = {
                cache: new Array<ArrayBuffer>(arg1[var1]),
                available: 0
            };
        }
    }

    // 858 obf: f.edg.l
    // 858 obf: f.edg._hfl
    static method_4307(arg0: number): ArrayBuffer {
        if (field_6198 === undefined) {
            return new ArrayBuffer(arg0);
        }
        for (let var1 = 0; var1 < field_6198.length; var1++) {
            if (field_6198[var1] >= arg0) {
                const var2 = field_6197[var1];
                if (var2.available > 0) {
                    const var3 = var2.cache[--var2.available];
                    delete var2.cache[var2.available];
                    return var3;
                } else {
                    return new ArrayBuffer(field_6198[var1]);
                }
            }
        }
        throw new Error('1826 ' + arg0);
    }

    // 858 obf: f.edg.j
    // 858 obf: f.edg._hfm
    static method_4308(arg0: ArrayBuffer): undefined {
        if (field_6198 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < field_6198.length; var1++) {
            if (arg0.byteLength === field_6198[var1]) {
                const var2 = field_6197[var1];
                if (var2.available < var2.cache.length) {
                    var2.cache[var2.available++] = arg0;
                }
                return;
            }
        }
        throw new Error('1827 ' + arg0.byteLength);
    }
}
// 858 obf: f.edg.b
let field_6200: unknown[] | null = null;
// 858 obf: f.edg.d
let field_6201 = null;
// 858 obf: f.edg.c
const field_6202 = 1e3;
// 858 obf: f.edg.e
const field_6203 = 1001;

// 858 obf: f.edg.i
const method_4980 = (arg0: unknown): void => {
    field_6201 = arg0;
};

// 858 obf: f.edg.h
const method_4981 = (arg0: unknown): void => {
    if (field_6200 === null) {
        field_6200 = new Array<unknown>(1);
        field_6200[0] = arg0;
    } else {
        field_6200[field_6200.length] = arg0;
    }
};

// 858 obf: f.edg.m
const method_4982 = (arg0: {
    // 858 obf: f.data
    data: { messageType: number; suppliedBuffers: { size: number; buffers: ArrayBuffer[] }[] };
}): void => {
    const var1 = arg0.data.messageType;
    if (var1 === field_6202) {
    } else if (var1 === field_6203) {
        const var2 = arg0.data.suppliedBuffers;
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3].size;
            for (let var5 = 0; var5 < field_6198.length; var5++) {
                if (var4 === field_6198[var5]) {
                    const var6 = field_6197[var5];
                    for (let var7 = 0; var7 < var2[var3].buffers.length; var7++) {
                        var6.cache[var6.available++] = var2[var3].buffers[var7];
                    }
                    break;
                }
            }
        }
    } else {
        throw new Error('1828 ' + var1);
    }
};

// 858 obf: f.edg.n
const method_4983 = (): void => {};
