// 854 obf: f.edg.k
let field_7921: { cache: ArrayBuffer[]; available: number }[];
// 854 obf: f.edg.o
let field_7922: number[];

// 854 obf: f.edg.g
// 854 obf: f.edg
export class ArrayBufferRecycler_ {
    private constructor() {}

    // 854 obf: f.edg.a
    // 854 obf: f.edg._bg
    static init(arg0: number[], arg1: number[]): void {
        field_7922 = arg0;
        field_7921 = new Array<{ cache: ArrayBuffer[]; available: number }>(field_7922.length);
        for (let var1 = 0; var1 < field_7922.length; var1++) {
            field_7921[var1] = {
                cache: new Array<ArrayBuffer>(arg1[var1]),
                available: 0
            };
        }
    }

    // 854 obf: f.edg.l
    // 854 obf: f.edg._hfl
    static method_5500(arg0: number): ArrayBuffer {
        if (field_7922 === undefined) {
            return new ArrayBuffer(arg0);
        }
        for (let var1 = 0; var1 < field_7922.length; var1++) {
            if (field_7922[var1] >= arg0) {
                const var2 = field_7921[var1];
                if (var2.available > 0) {
                    const var3 = var2.cache[--var2.available];
                    delete var2.cache[var2.available];
                    return var3;
                } else {
                    return new ArrayBuffer(field_7922[var1]);
                }
            }
        }
        throw new Error('1826 ' + arg0);
    }

    // 854 obf: f.edg.j
    // 854 obf: f.edg._internal_hfm
    static _internal_hfm(arg0: ArrayBuffer): undefined {
        if (field_7922 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < field_7922.length; var1++) {
            if (arg0.byteLength === field_7922[var1]) {
                const var2 = field_7921[var1];
                if (var2.available < var2.cache.length) {
                    var2.cache[var2.available++] = arg0;
                }
                return;
            }
        }
        throw new Error('1827 ' + arg0.byteLength);
    }
}
// 854 obf: f.edg.b
let field_7924: unknown[] | null = null;
// 854 obf: f.edg.d
let field_7925 = null;
// 854 obf: f.edg.c
const field_7926 = 1e3;
// 854 obf: f.edg.e
const field_7927 = 1001;

// 854 obf: f.edg.i
const method_6163 = (arg0: unknown): void => {
    field_7925 = arg0;
};

// 854 obf: f.edg.h
const method_6164 = (arg0: unknown): void => {
    if (field_7924 === null) {
        field_7924 = new Array<unknown>(1);
        field_7924[0] = arg0;
    } else {
        field_7924[field_7924.length] = arg0;
    }
};

// 854 obf: f.edg.m
const method_6165 = (arg0: {
    // 854 obf: f.data
    data: { messageType: number; suppliedBuffers: { size: number; buffers: ArrayBuffer[] }[] };
}): void => {
    const var1 = arg0.data.messageType;
    if (var1 === field_7926) {
    } else if (var1 === field_7927) {
        const var2 = arg0.data.suppliedBuffers;
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3].size;
            for (let var5 = 0; var5 < field_7922.length; var5++) {
                if (var4 === field_7922[var5]) {
                    const var6 = field_7921[var5];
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

// 854 obf: f.edg.n
const method_6166 = (): void => {};
