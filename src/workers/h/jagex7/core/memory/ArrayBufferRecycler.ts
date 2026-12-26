// 855 obf: h.ffk.k
let field_9335: { cache: ArrayBuffer[]; available: number }[];
// 855 obf: h.ffk.o
let field_9336: number[];

// 855 obf: h.ffk.g
// 855 obf: h.ffk
export class ArrayBufferRecycler_ {
    private constructor() {}

    // 855 obf: h.ffk.a
    // 855 obf: h.ffk._bg
    static init(arg0: number[], arg1: number[]): void {
        field_9336 = arg0;
        field_9335 = new Array<{ cache: ArrayBuffer[]; available: number }>(field_9336.length);
        for (let var1 = 0; var1 < field_9336.length; var1++) {
            field_9335[var1] = {
                cache: new Array<ArrayBuffer>(arg1[var1]),
                available: 0
            };
        }
    }

    // 855 obf: h.ffk.l
    // 855 obf: h.ffk._hfl
    static method_6455(arg0: number): ArrayBuffer {
        if (field_9336 === undefined) {
            return new ArrayBuffer(arg0);
        }
        for (let var1 = 0; var1 < field_9336.length; var1++) {
            if (field_9336[var1] >= arg0) {
                const var2 = field_9335[var1];
                if (var2.available > 0) {
                    const var3 = var2.cache[--var2.available];
                    delete var2.cache[var2.available];
                    return var3;
                } else {
                    return new ArrayBuffer(field_9336[var1]);
                }
            }
        }
        throw new Error('2550 ' + arg0);
    }

    // 855 obf: h.ffk.j
    // 855 obf: h.ffk._hfm
    static method_6456(arg0: ArrayBuffer): undefined {
        if (field_9336 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < field_9336.length; var1++) {
            if (arg0.byteLength === field_9336[var1]) {
                const var2 = field_9335[var1];
                if (var2.available < var2.cache.length) {
                    var2.cache[var2.available++] = arg0;
                }
                return;
            }
        }
        throw new Error('2551 ' + arg0.byteLength);
    }
}
// 855 obf: h.ffk.b
let field_9338: unknown[] | null = null;
// 855 obf: h.ffk.d
let field_9339 = null;
// 855 obf: h.ffk.c
const field_9340 = 1e3;
// 855 obf: h.ffk.e
const field_9341 = 1001;

// 855 obf: h.ffk.i
const method_7102 = (arg0: unknown): void => {
    field_9339 = arg0;
};

// 855 obf: h.ffk.h
const method_7103 = (arg0: unknown): void => {
    if (field_9338 === null) {
        field_9338 = new Array<unknown>(1);
        field_9338[0] = arg0;
    } else {
        field_9338[field_9338.length] = arg0;
    }
};

// 855 obf: h.ffk.m
const method_7104 = (arg0: {
    // 855 obf: h.data
    data: { messageType: number; suppliedBuffers: { size: number; buffers: ArrayBuffer[] }[] };
}): void => {
    const var1 = arg0.data.messageType;
    if (var1 === field_9340) {
    } else if (var1 === field_9341) {
        const var2 = arg0.data.suppliedBuffers;
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3].size;
            for (let var5 = 0; var5 < field_9336.length; var5++) {
                if (var4 === field_9336[var5]) {
                    const var6 = field_9335[var5];
                    for (let var7 = 0; var7 < var2[var3].buffers.length; var7++) {
                        var6.cache[var6.available++] = var2[var3].buffers[var7];
                    }
                    break;
                }
            }
        }
    } else {
        throw new Error('2552 ' + var1);
    }
};

// 855 obf: h.ffk.n
const method_7105 = (): void => {};
