// 783 obf: e.edg.k
let field_7605: { cache: ArrayBuffer[]; available: number }[];
// 783 obf: e.edg.o
let field_7606: number[];

// 783 obf: e.edg.g
// 783 obf: e.edg
export class ArrayBufferRecycler_ {
    private constructor() {}

    // 783 obf: e.edg.a
    // 783 obf: e.edg._bg
    static init(arg0: number[], arg1: number[]): void {
        field_7606 = arg0;
        field_7605 = new Array<{ cache: ArrayBuffer[]; available: number }>(field_7606.length);
        for (let var1 = 0; var1 < field_7606.length; var1++) {
            field_7605[var1] = {
                cache: new Array<ArrayBuffer>(arg1[var1]),
                available: 0
            };
        }
    }

    // 783 obf: e.edg.l
    // 783 obf: e.edg._hfl
    static method_5277(arg0: number): ArrayBuffer {
        if (field_7606 === undefined) {
            return new ArrayBuffer(arg0);
        }
        for (let var1 = 0; var1 < field_7606.length; var1++) {
            if (field_7606[var1] >= arg0) {
                const var2 = field_7605[var1];
                if (var2.available > 0) {
                    const var3 = var2.cache[--var2.available];
                    delete var2.cache[var2.available];
                    return var3;
                } else {
                    return new ArrayBuffer(field_7606[var1]);
                }
            }
        }
        throw new Error('1826 ' + arg0);
    }

    // 783 obf: e.edg.j
    // 783 obf: e.edg._hfm
    static method_5278(arg0: ArrayBuffer): undefined {
        if (field_7606 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < field_7606.length; var1++) {
            if (arg0.byteLength === field_7606[var1]) {
                const var2 = field_7605[var1];
                if (var2.available < var2.cache.length) {
                    var2.cache[var2.available++] = arg0;
                }
                return;
            }
        }
        throw new Error('1827 ' + arg0.byteLength);
    }
}
// 783 obf: e.edg.b
let field_7608: unknown[] | null = null;
// 783 obf: e.edg.d
let field_7609 = null;
// 783 obf: e.edg.c
const field_7610 = 1e3;
// 783 obf: e.edg.e
const field_7611 = 1001;

// 783 obf: e.edg.i
const method_5940 = (arg0: unknown): void => {
    field_7609 = arg0;
};

// 783 obf: e.edg.h
const method_5941 = (arg0: unknown): void => {
    if (field_7608 === null) {
        field_7608 = new Array<unknown>(1);
        field_7608[0] = arg0;
    } else {
        field_7608[field_7608.length] = arg0;
    }
};

// 783 obf: e.edg.m
const method_5942 = (arg0: {
    // 783 obf: e.data
    data: { messageType: number; suppliedBuffers: { size: number; buffers: ArrayBuffer[] }[] };
}): void => {
    const var1 = arg0.data.messageType;
    if (var1 === field_7610) {
    } else if (var1 === field_7611) {
        const var2 = arg0.data.suppliedBuffers;
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3].size;
            for (let var5 = 0; var5 < field_7606.length; var5++) {
                if (var4 === field_7606[var5]) {
                    const var6 = field_7605[var5];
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

// 783 obf: e.edg.n
const method_5943 = (): void => {};
