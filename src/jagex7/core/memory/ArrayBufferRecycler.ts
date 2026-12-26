// Candidate method: _bg = init

// 783 obf: bootstrap.zi.m
let field_4146: { cache: ArrayBuffer[]; available: number }[];
// 783 obf: bootstrap.zi.o
let field_4147: number[];

// 783 obf: bootstrap.zi.i
// 783 obf: bootstrap.zi
export class ArrayBufferRecycler_ {
    private constructor() {}

    // 783 obf: bootstrap.zi.a
    // 783 obf: bootstrap.zi._bg
    static method_1(arg0: number[], arg1: number[]): void {
        field_4147 = arg0;
        field_4146 = new Array<{ cache: ArrayBuffer[]; available: number }>(field_4147.length);
        for (let var1 = 0; var1 < field_4147.length; var1++) {
            field_4146[var1] = {
                cache: new Array<ArrayBuffer>(arg1[var1]),
                available: 0
            };
        }
    }

    // 783 obf: bootstrap.zi.g
    // 783 obf: bootstrap.zi._evo
    static method_69(arg0: number): ArrayBuffer {
        if (field_4147 === undefined) {
            return new ArrayBuffer(arg0);
        }
        for (let var1 = 0; var1 < field_4147.length; var1++) {
            if (field_4147[var1] >= arg0) {
                const var2 = field_4146[var1];
                if (var2.available > 0) {
                    const var3 = var2.cache[--var2.available];
                    delete var2.cache[var2.available];
                    return var3;
                } else {
                    return new ArrayBuffer(field_4147[var1]);
                }
            }
        }
        throw new Error('1052 ' + arg0);
    }

    // 783 obf: bootstrap.zi.e
    // 783 obf: bootstrap.zi._evp
    static method_70(arg0: ArrayBuffer): undefined {
        if (field_4147 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < field_4147.length; var1++) {
            if (arg0.byteLength === field_4147[var1]) {
                const var2 = field_4146[var1];
                if (var2.available < var2.cache.length) {
                    var2.cache[var2.available++] = arg0;
                }
                return;
            }
        }
        throw new Error('1053 ' + arg0.byteLength);
    }
}
// 783 obf: bootstrap.zi.b
let field_4149: unknown[] | null = null;
// 783 obf: bootstrap.zi.d
let field_4150 = null;
// 783 obf: bootstrap.zi.c
const field_4151 = 1e3;
// 783 obf: bootstrap.zi.h
const field_4152 = 1001;

// 783 obf: bootstrap.zi.k
const method_3899 = (arg0: unknown): void => {
    field_4150 = arg0;
};

// 783 obf: bootstrap.zi.j
const method_3900 = (arg0: unknown): void => {
    if (field_4149 === null) {
        field_4149 = new Array<unknown>(1);
        field_4149[0] = arg0;
    } else {
        field_4149[field_4149.length] = arg0;
    }
};

// 783 obf: bootstrap.zi.f
const method_3901 = (arg0: {
    // 783 obf: bootstrap.data
    data: { messageType: number; suppliedBuffers: { size: number; buffers: ArrayBuffer[] }[] };
}): void => {
    const var1 = arg0.data.messageType;
    if (var1 === field_4151) {
    } else if (var1 === field_4152) {
        const var2 = arg0.data.suppliedBuffers;
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3].size;
            for (let var5 = 0; var5 < field_4147.length; var5++) {
                if (var4 === field_4147[var5]) {
                    const var6 = field_4146[var5];
                    for (let var7 = 0; var7 < var2[var3].buffers.length; var7++) {
                        var6.cache[var6.available++] = var2[var3].buffers[var7];
                    }
                    break;
                }
            }
        }
    } else {
        throw new Error('1054 ' + var1);
    }
};

// 783 obf: bootstrap.zi.n
const method_3902 = (): void => {};
