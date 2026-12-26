// 854 obf: g.ffk.k
let field_9341: { cache: ArrayBuffer[]; available: number }[];
// 854 obf: g.ffk.o
let field_9342: number[];

// 854 obf: g.ffk.g
// 854 obf: g.ffk
export class ArrayBufferRecycler_ {
    private constructor() {}

    // 854 obf: g.ffk.a
    // 854 obf: g.ffk._bg
    static init(arg0: number[], arg1: number[]): void {
        field_9342 = arg0;
        field_9341 = new Array<{ cache: ArrayBuffer[]; available: number }>(field_9342.length);
        for (let var1 = 0; var1 < field_9342.length; var1++) {
            field_9341[var1] = {
                cache: new Array<ArrayBuffer>(arg1[var1]),
                available: 0
            };
        }
    }

    // 854 obf: g.ffk.l
    // 854 obf: g.ffk._hfl
    static method_6450(arg0: number): ArrayBuffer {
        if (field_9342 === undefined) {
            return new ArrayBuffer(arg0);
        }
        for (let var1 = 0; var1 < field_9342.length; var1++) {
            if (field_9342[var1] >= arg0) {
                const var2 = field_9341[var1];
                if (var2.available > 0) {
                    const var3 = var2.cache[--var2.available];
                    delete var2.cache[var2.available];
                    return var3;
                } else {
                    return new ArrayBuffer(field_9342[var1]);
                }
            }
        }
        throw new Error('2550 ' + arg0);
    }

    // 854 obf: g.ffk.j
    // 854 obf: g.ffk._hfm
    static method_6451(arg0: ArrayBuffer): undefined {
        if (field_9342 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < field_9342.length; var1++) {
            if (arg0.byteLength === field_9342[var1]) {
                const var2 = field_9341[var1];
                if (var2.available < var2.cache.length) {
                    var2.cache[var2.available++] = arg0;
                }
                return;
            }
        }
        throw new Error('2551 ' + arg0.byteLength);
    }
}
// 854 obf: g.ffk.b
let field_9344: unknown[] | null = null;
// 854 obf: g.ffk.d
let field_9345 = null;
// 854 obf: g.ffk.c
const field_9346 = 1e3;
// 854 obf: g.ffk.e
const field_9347 = 1001;

// 854 obf: g.ffk.i
const method_7099 = (arg0: unknown): void => {
    field_9345 = arg0;
};

// 854 obf: g.ffk.h
const method_7100 = (arg0: unknown): void => {
    if (field_9344 === null) {
        field_9344 = new Array<unknown>(1);
        field_9344[0] = arg0;
    } else {
        field_9344[field_9344.length] = arg0;
    }
};

// 854 obf: g.ffk.m
const method_7101 = (arg0: {
    // 854 obf: g.data
    data: { messageType: number; suppliedBuffers: { size: number; buffers: ArrayBuffer[] }[] };
}): void => {
    const var1 = arg0.data.messageType;
    if (var1 === field_9346) {
    } else if (var1 === field_9347) {
        const var2 = arg0.data.suppliedBuffers;
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3].size;
            for (let var5 = 0; var5 < field_9342.length; var5++) {
                if (var4 === field_9342[var5]) {
                    const var6 = field_9341[var5];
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

// 854 obf: g.ffk.n
const method_7102 = (): void => {};
