// 780 obf: e.edg.k
let field_7577: { cache: ArrayBuffer[]; available: number }[];
// 780 obf: e.edg.o
let field_7578: number[];

// 780 obf: e.edg.g
// 780 obf: e.edg
export class ArrayBufferRecycler_ {
    private constructor() {}

    // 780 obf: e.edg.a
    // 780 obf: e.edg._bg
    static init(arg0: number[], arg1: number[]): void {
        field_7578 = arg0;
        field_7577 = new Array<{ cache: ArrayBuffer[]; available: number }>(field_7578.length);
        for (let var1 = 0; var1 < field_7578.length; var1++) {
            field_7577[var1] = {
                cache: new Array<ArrayBuffer>(arg1[var1]),
                available: 0
            };
        }
    }

    // 780 obf: e.edg.l
    // 780 obf: e.edg._hfl
    static method_5247(arg0: number): ArrayBuffer {
        if (field_7578 === undefined) {
            return new ArrayBuffer(arg0);
        }
        for (let var1 = 0; var1 < field_7578.length; var1++) {
            if (field_7578[var1] >= arg0) {
                const var2 = field_7577[var1];
                if (var2.available > 0) {
                    const var3 = var2.cache[--var2.available];
                    delete var2.cache[var2.available];
                    return var3;
                } else {
                    return new ArrayBuffer(field_7578[var1]);
                }
            }
        }
        throw new Error('1826 ' + arg0);
    }

    // 780 obf: e.edg.j
    // 780 obf: e.edg._hfm
    static method_5248(arg0: ArrayBuffer): undefined {
        if (field_7578 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < field_7578.length; var1++) {
            if (arg0.byteLength === field_7578[var1]) {
                const var2 = field_7577[var1];
                if (var2.available < var2.cache.length) {
                    var2.cache[var2.available++] = arg0;
                }
                return;
            }
        }
        throw new Error('1827 ' + arg0.byteLength);
    }
}
// 780 obf: e.edg.b
let field_7580: unknown[] | null = null;
// 780 obf: e.edg.d
let field_7581 = null;
// 780 obf: e.edg.c
const field_7582 = 1e3;
// 780 obf: e.edg.e
const field_7583 = 1001;

// 780 obf: e.edg.i
const method_5913 = (arg0: unknown): void => {
    field_7581 = arg0;
};

// 780 obf: e.edg.h
const method_5914 = (arg0: unknown): void => {
    if (field_7580 === null) {
        field_7580 = new Array<unknown>(1);
        field_7580[0] = arg0;
    } else {
        field_7580[field_7580.length] = arg0;
    }
};

// 780 obf: e.edg.m
const method_5915 = (arg0: {
    // 780 obf: e.data
    data: { messageType: number; suppliedBuffers: { size: number; buffers: ArrayBuffer[] }[] };
}): void => {
    const var1 = arg0.data.messageType;
    if (var1 === field_7582) {
    } else if (var1 === field_7583) {
        const var2 = arg0.data.suppliedBuffers;
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3].size;
            for (let var5 = 0; var5 < field_7578.length; var5++) {
                if (var4 === field_7578[var5]) {
                    const var6 = field_7577[var5];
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

// 780 obf: e.edg.n
const method_5916 = (): void => {};
