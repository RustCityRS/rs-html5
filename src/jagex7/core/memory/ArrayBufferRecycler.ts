// Candidate method: _bi = init

// 780 obf: bootstrap.blg.j
let field_4376: { cache: ArrayBuffer[]; available: number }[];
// 780 obf: bootstrap.blg.o
let field_4377: number[];

// 780 obf: bootstrap.blg.f
// 780 obf: bootstrap.blg
export class ArrayBufferRecycler_ {
    private constructor() {}

    // 780 obf: bootstrap.blg.n
    // 780 obf: bootstrap.blg._bi
    static method_7(arg0: number[], arg1: number[]): void {
        field_4377 = arg0;
        field_4376 = new Array<{ cache: ArrayBuffer[]; available: number }>(field_4377.length);
        for (let var1 = 0; var1 < field_4377.length; var1++) {
            field_4376[var1] = {
                cache: new Array<ArrayBuffer>(arg1[var1]),
                available: 0
            };
        }
    }

    // 780 obf: bootstrap.blg.i
    // 780 obf: bootstrap.blg._ewd
    static method_442(arg0: number): ArrayBuffer {
        if (field_4377 === undefined) {
            return new ArrayBuffer(arg0);
        }
        for (let var1 = 0; var1 < field_4377.length; var1++) {
            if (field_4377[var1] >= arg0) {
                const var2 = field_4376[var1];
                if (var2.available > 0) {
                    const var3 = var2.cache[--var2.available];
                    delete var2.cache[var2.available];
                    return var3;
                } else {
                    return new ArrayBuffer(field_4377[var1]);
                }
            }
        }
        throw new Error('776 ' + arg0);
    }

    // 780 obf: bootstrap.blg.d
    // 780 obf: bootstrap.blg._ewf
    static method_443(arg0: ArrayBuffer): undefined {
        if (field_4377 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < field_4377.length; var1++) {
            if (arg0.byteLength === field_4377[var1]) {
                const var2 = field_4376[var1];
                if (var2.available < var2.cache.length) {
                    var2.cache[var2.available++] = arg0;
                }
                return;
            }
        }
        throw new Error('777 ' + arg0.byteLength);
    }
}
// 780 obf: bootstrap.blg.a
let field_4379: unknown[] | null = null;
// 780 obf: bootstrap.blg.c
let field_4380 = null;
// 780 obf: bootstrap.blg.b
const field_4381 = 1e3;
// 780 obf: bootstrap.blg.e
const field_4382 = 1001;

// 780 obf: bootstrap.blg.h
const method_4082 = (arg0: unknown): void => {
    field_4380 = arg0;
};

// 780 obf: bootstrap.blg.g
const method_4083 = (arg0: unknown): void => {
    if (field_4379 === null) {
        field_4379 = new Array<unknown>(1);
        field_4379[0] = arg0;
    } else {
        field_4379[field_4379.length] = arg0;
    }
};

// 780 obf: bootstrap.blg.k
const method_4084 = (arg0: {
    // 780 obf: bootstrap.data
    data: { messageType: number; suppliedBuffers: { size: number; buffers: ArrayBuffer[] }[] };
}): void => {
    const var1 = arg0.data.messageType;
    if (var1 === field_4381) {
    } else if (var1 === field_4382) {
        const var2 = arg0.data.suppliedBuffers;
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3].size;
            for (let var5 = 0; var5 < field_4377.length; var5++) {
                if (var4 === field_4377[var5]) {
                    const var6 = field_4376[var5];
                    for (let var7 = 0; var7 < var2[var3].buffers.length; var7++) {
                        var6.cache[var6.available++] = var2[var3].buffers[var7];
                    }
                    break;
                }
            }
        }
    } else {
        throw new Error('778 ' + var1);
    }
};

// 780 obf: bootstrap.blg.m
const method_4085 = (): void => {};
