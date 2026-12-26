// 822 obf: g.ffk.k
let field_9362: { cache: ArrayBuffer[]; available: number }[];
// 822 obf: g.ffk.o
let field_9363: number[];

// 822 obf: g.ffk.g
// 822 obf: g.ffk
export class ArrayBufferRecycler_ {
    private constructor() {}

    // 822 obf: g.ffk.a
    // 822 obf: g.ffk._bg
    static init(arg0: number[], arg1: number[]): void {
        field_9363 = arg0;
        field_9362 = new Array<{ cache: ArrayBuffer[]; available: number }>(field_9363.length);
        for (let var1 = 0; var1 < field_9363.length; var1++) {
            field_9362[var1] = {
                cache: new Array<ArrayBuffer>(arg1[var1]),
                available: 0
            };
        }
    }

    // 822 obf: g.ffk.l
    // 822 obf: g.ffk._hfl
    static method_6466(arg0: number): ArrayBuffer {
        if (field_9363 === undefined) {
            return new ArrayBuffer(arg0);
        }
        for (let var1 = 0; var1 < field_9363.length; var1++) {
            if (field_9363[var1] >= arg0) {
                const var2 = field_9362[var1];
                if (var2.available > 0) {
                    const var3 = var2.cache[--var2.available];
                    delete var2.cache[var2.available];
                    return var3;
                } else {
                    return new ArrayBuffer(field_9363[var1]);
                }
            }
        }
        throw new Error('2550 ' + arg0);
    }

    // 822 obf: g.ffk.j
    // 822 obf: g.ffk._hfm
    static method_6467(arg0: ArrayBuffer): undefined {
        if (field_9363 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < field_9363.length; var1++) {
            if (arg0.byteLength === field_9363[var1]) {
                const var2 = field_9362[var1];
                if (var2.available < var2.cache.length) {
                    var2.cache[var2.available++] = arg0;
                }
                return;
            }
        }
        throw new Error('2551 ' + arg0.byteLength);
    }
}
// 822 obf: g.ffk.b
let field_9365: unknown[] | null = null;
// 822 obf: g.ffk.d
let field_9366 = null;
// 822 obf: g.ffk.c
const field_9367 = 1e3;
// 822 obf: g.ffk.e
const field_9368 = 1001;

// 822 obf: g.ffk.i
const method_7115 = (arg0: unknown): void => {
    field_9366 = arg0;
};

// 822 obf: g.ffk.h
const method_7116 = (arg0: unknown): void => {
    if (field_9365 === null) {
        field_9365 = new Array<unknown>(1);
        field_9365[0] = arg0;
    } else {
        field_9365[field_9365.length] = arg0;
    }
};

// 822 obf: g.ffk.m
const method_7117 = (arg0: {
    // 822 obf: g.data
    data: { messageType: number; suppliedBuffers: { size: number; buffers: ArrayBuffer[] }[] };
}): void => {
    const var1 = arg0.data.messageType;
    if (var1 === field_9367) {
    } else if (var1 === field_9368) {
        const var2 = arg0.data.suppliedBuffers;
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3].size;
            for (let var5 = 0; var5 < field_9363.length; var5++) {
                if (var4 === field_9363[var5]) {
                    const var6 = field_9362[var5];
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

// 822 obf: g.ffk.n
const method_7118 = (): void => {};
