// 855 obf: f.edg.k
let field_7913: { cache: ArrayBuffer[]; available: number }[];
// 855 obf: f.edg.o
let field_7914: number[];

// 855 obf: f.edg.g
// 855 obf: f.edg
export class ArrayBufferRecycler_ {
    private constructor() {}

    // 855 obf: f.edg.a
    // 855 obf: f.edg._bg
    static init(arg0: number[], arg1: number[]): void {
        field_7914 = arg0;
        field_7913 = new Array<{ cache: ArrayBuffer[]; available: number }>(field_7914.length);
        for (let var1 = 0; var1 < field_7914.length; var1++) {
            field_7913[var1] = {
                cache: new Array<ArrayBuffer>(arg1[var1]),
                available: 0
            };
        }
    }

    // 855 obf: f.edg.l
    // 855 obf: f.edg._hfl
    static method_5508(arg0: number): ArrayBuffer {
        if (field_7914 === undefined) {
            return new ArrayBuffer(arg0);
        }
        for (let var1 = 0; var1 < field_7914.length; var1++) {
            if (field_7914[var1] >= arg0) {
                const var2 = field_7913[var1];
                if (var2.available > 0) {
                    const var3 = var2.cache[--var2.available];
                    delete var2.cache[var2.available];
                    return var3;
                } else {
                    return new ArrayBuffer(field_7914[var1]);
                }
            }
        }
        throw new Error('1826 ' + arg0);
    }

    // 855 obf: f.edg.j
    // 855 obf: f.edg._hfm
    static method_5509(arg0: ArrayBuffer): undefined {
        if (field_7914 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < field_7914.length; var1++) {
            if (arg0.byteLength === field_7914[var1]) {
                const var2 = field_7913[var1];
                if (var2.available < var2.cache.length) {
                    var2.cache[var2.available++] = arg0;
                }
                return;
            }
        }
        throw new Error('1827 ' + arg0.byteLength);
    }
}
// 855 obf: f.edg.b
let field_7916: unknown[] | null = null;
// 855 obf: f.edg.d
let field_7917 = null;
// 855 obf: f.edg.c
const field_7918 = 1e3;
// 855 obf: f.edg.e
const field_7919 = 1001;

// 855 obf: f.edg.i
const method_6168 = (arg0: unknown): void => {
    field_7917 = arg0;
};

// 855 obf: f.edg.h
const method_6169 = (arg0: unknown): void => {
    if (field_7916 === null) {
        field_7916 = new Array<unknown>(1);
        field_7916[0] = arg0;
    } else {
        field_7916[field_7916.length] = arg0;
    }
};

// 855 obf: f.edg.m
const method_6170 = (arg0: {
    // 855 obf: f.data
    data: { messageType: number; suppliedBuffers: { size: number; buffers: ArrayBuffer[] }[] };
}): void => {
    const var1 = arg0.data.messageType;
    if (var1 === field_7918) {
    } else if (var1 === field_7919) {
        const var2 = arg0.data.suppliedBuffers;
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3].size;
            for (let var5 = 0; var5 < field_7914.length; var5++) {
                if (var4 === field_7914[var5]) {
                    const var6 = field_7913[var5];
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

// 855 obf: f.edg.n
const method_6171 = (): void => {};
