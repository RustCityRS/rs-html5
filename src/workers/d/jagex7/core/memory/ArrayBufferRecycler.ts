// 831 obf: d.edg.k
let field_7985: { cache: ArrayBuffer[]; available: number }[];
// 831 obf: d.edg.o
let field_7986: number[];

// 831 obf: d.edg.g
// 831 obf: d.edg
export class ArrayBufferRecycler_ {
    private constructor() {}

    // 831 obf: d.edg.a
    // 831 obf: d.edg._bg
    static init(arg0: number[], arg1: number[]): void {
        field_7986 = arg0;
        field_7985 = new Array<{ cache: ArrayBuffer[]; available: number }>(field_7986.length);
        for (let var1 = 0; var1 < field_7986.length; var1++) {
            field_7985[var1] = {
                cache: new Array<ArrayBuffer>(arg1[var1]),
                available: 0
            };
        }
    }

    // 831 obf: d.edg.l
    // 831 obf: d.edg._hfl
    static method_5489(arg0: number): ArrayBuffer {
        if (field_7986 === undefined) {
            return new ArrayBuffer(arg0);
        }
        for (let var1 = 0; var1 < field_7986.length; var1++) {
            if (field_7986[var1] >= arg0) {
                const var2 = field_7985[var1];
                if (var2.available > 0) {
                    const var3 = var2.cache[--var2.available];
                    delete var2.cache[var2.available];
                    return var3;
                } else {
                    return new ArrayBuffer(field_7986[var1]);
                }
            }
        }
        throw new Error('1826 ' + arg0);
    }

    // 831 obf: d.edg.j
    // 831 obf: d.edg._hfm
    static method_5490(arg0: ArrayBuffer): undefined {
        if (field_7986 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < field_7986.length; var1++) {
            if (arg0.byteLength === field_7986[var1]) {
                const var2 = field_7985[var1];
                if (var2.available < var2.cache.length) {
                    var2.cache[var2.available++] = arg0;
                }
                return;
            }
        }
        throw new Error('1827 ' + arg0.byteLength);
    }
}
// 831 obf: d.edg.b
let field_7988: unknown[] | null = null;
// 831 obf: d.edg.d
let field_7989 = null;
// 831 obf: d.edg.c
const field_7990 = 1e3;
// 831 obf: d.edg.e
const field_7991 = 1001;

// 831 obf: d.edg.i
const method_6156 = (arg0: unknown): void => {
    field_7989 = arg0;
};

// 831 obf: d.edg.h
const method_6157 = (arg0: unknown): void => {
    if (field_7988 === null) {
        field_7988 = new Array<unknown>(1);
        field_7988[0] = arg0;
    } else {
        field_7988[field_7988.length] = arg0;
    }
};

// 831 obf: d.edg.m
const method_6158 = (arg0: {
    // 831 obf: d.data
    data: { messageType: number; suppliedBuffers: { size: number; buffers: ArrayBuffer[] }[] };
}): void => {
    const var1 = arg0.data.messageType;
    if (var1 === field_7990) {
    } else if (var1 === field_7991) {
        const var2 = arg0.data.suppliedBuffers;
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3].size;
            for (let var5 = 0; var5 < field_7986.length; var5++) {
                if (var4 === field_7986[var5]) {
                    const var6 = field_7985[var5];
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

// 831 obf: d.edg.n
const method_6159 = (): void => {};
