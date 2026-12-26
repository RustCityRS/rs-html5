// 780 obf: g.ffk.k
let field_8993: { cache: ArrayBuffer[]; available: number }[];
// 780 obf: g.ffk.o
let field_8994: number[];

// 780 obf: g.ffk.g
// 780 obf: g.ffk
export class ArrayBufferRecycler_ {
    private constructor() {}

    // 780 obf: g.ffk.a
    // 780 obf: g.ffk._bg
    static init(arg0: number[], arg1: number[]): void {
        field_8994 = arg0;
        field_8993 = new Array<{ cache: ArrayBuffer[]; available: number }>(field_8994.length);
        for (let var1 = 0; var1 < field_8994.length; var1++) {
            field_8993[var1] = {
                cache: new Array<ArrayBuffer>(arg1[var1]),
                available: 0
            };
        }
    }

    // 780 obf: g.ffk.l
    // 780 obf: g.ffk._hfl
    static method_6200(arg0: number): ArrayBuffer {
        if (field_8994 === undefined) {
            return new ArrayBuffer(arg0);
        }
        for (let var1 = 0; var1 < field_8994.length; var1++) {
            if (field_8994[var1] >= arg0) {
                const var2 = field_8993[var1];
                if (var2.available > 0) {
                    const var3 = var2.cache[--var2.available];
                    delete var2.cache[var2.available];
                    return var3;
                } else {
                    return new ArrayBuffer(field_8994[var1]);
                }
            }
        }
        throw new Error('2550 ' + arg0);
    }

    // 780 obf: g.ffk.j
    // 780 obf: g.ffk._hfm
    static method_6201(arg0: ArrayBuffer): undefined {
        if (field_8994 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < field_8994.length; var1++) {
            if (arg0.byteLength === field_8994[var1]) {
                const var2 = field_8993[var1];
                if (var2.available < var2.cache.length) {
                    var2.cache[var2.available++] = arg0;
                }
                return;
            }
        }
        throw new Error('2551 ' + arg0.byteLength);
    }
}
// 780 obf: g.ffk.b
let field_8996: unknown[] | null = null;
// 780 obf: g.ffk.d
let field_8997 = null;
// 780 obf: g.ffk.c
const field_8998 = 1e3;
// 780 obf: g.ffk.e
const field_8999 = 1001;

// 780 obf: g.ffk.i
const method_6849 = (arg0: unknown): void => {
    field_8997 = arg0;
};

// 780 obf: g.ffk.h
const method_6850 = (arg0: unknown): void => {
    if (field_8996 === null) {
        field_8996 = new Array<unknown>(1);
        field_8996[0] = arg0;
    } else {
        field_8996[field_8996.length] = arg0;
    }
};

// 780 obf: g.ffk.m
const method_6851 = (arg0: {
    // 780 obf: g.data
    data: { messageType: number; suppliedBuffers: { size: number; buffers: ArrayBuffer[] }[] };
}): void => {
    const var1 = arg0.data.messageType;
    if (var1 === field_8998) {
    } else if (var1 === field_8999) {
        const var2 = arg0.data.suppliedBuffers;
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3].size;
            for (let var5 = 0; var5 < field_8994.length; var5++) {
                if (var4 === field_8994[var5]) {
                    const var6 = field_8993[var5];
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

// 780 obf: g.ffk.n
const method_6852 = (): void => {};
