// 858 obf: g.ffk.k
let field_7619: { cache: ArrayBuffer[]; available: number }[];
// 858 obf: g.ffk.o
let field_7620: number[];

// 858 obf: g.ffk.g
// 858 obf: g.ffk
export class ArrayBufferRecycler_ {
    private constructor() {}

    // 858 obf: g.ffk.a
    // 858 obf: g.ffk._bg
    static init(arg0: number[], arg1: number[]): void {
        field_7620 = arg0;
        field_7619 = new Array<{ cache: ArrayBuffer[]; available: number }>(field_7620.length);
        for (let var1 = 0; var1 < field_7620.length; var1++) {
            field_7619[var1] = {
                cache: new Array<ArrayBuffer>(arg1[var1]),
                available: 0
            };
        }
    }

    // 858 obf: g.ffk.l
    // 858 obf: g.ffk._hfl
    static method_5267(arg0: number): ArrayBuffer {
        if (field_7620 === undefined) {
            return new ArrayBuffer(arg0);
        }
        for (let var1 = 0; var1 < field_7620.length; var1++) {
            if (field_7620[var1] >= arg0) {
                const var2 = field_7619[var1];
                if (var2.available > 0) {
                    const var3 = var2.cache[--var2.available];
                    delete var2.cache[var2.available];
                    return var3;
                } else {
                    return new ArrayBuffer(field_7620[var1]);
                }
            }
        }
        throw new Error('2550 ' + arg0);
    }

    // 858 obf: g.ffk.j
    // 858 obf: g.ffk._hfm
    static method_5268(arg0: ArrayBuffer): undefined {
        if (field_7620 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < field_7620.length; var1++) {
            if (arg0.byteLength === field_7620[var1]) {
                const var2 = field_7619[var1];
                if (var2.available < var2.cache.length) {
                    var2.cache[var2.available++] = arg0;
                }
                return;
            }
        }
        throw new Error('2551 ' + arg0.byteLength);
    }
}
// 858 obf: g.ffk.b
let field_7622: unknown[] | null = null;
// 858 obf: g.ffk.d
let field_7623 = null;
// 858 obf: g.ffk.c
const field_7624 = 1e3;
// 858 obf: g.ffk.e
const field_7625 = 1001;

// 858 obf: g.ffk.i
const method_5916 = (arg0: unknown): void => {
    field_7623 = arg0;
};

// 858 obf: g.ffk.h
const method_5917 = (arg0: unknown): void => {
    if (field_7622 === null) {
        field_7622 = new Array<unknown>(1);
        field_7622[0] = arg0;
    } else {
        field_7622[field_7622.length] = arg0;
    }
};

// 858 obf: g.ffk.m
const method_5918 = (arg0: {
    // 858 obf: g.data
    data: { messageType: number; suppliedBuffers: { size: number; buffers: ArrayBuffer[] }[] };
}): void => {
    const var1 = arg0.data.messageType;
    if (var1 === field_7624) {
    } else if (var1 === field_7625) {
        const var2 = arg0.data.suppliedBuffers;
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3].size;
            for (let var5 = 0; var5 < field_7620.length; var5++) {
                if (var4 === field_7620[var5]) {
                    const var6 = field_7619[var5];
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

// 858 obf: g.ffk.n
const method_5919 = (): void => {};
