// 789 obf: f.ffk.k
let field_9133: { cache: ArrayBuffer[]; available: number }[];
// 789 obf: f.ffk.o
let field_9134: number[];

// 789 obf: f.ffk.g
// 789 obf: f.ffk
export class ArrayBufferRecycler_ {
    private constructor() {}

    // 789 obf: f.ffk.a
    // 789 obf: f.ffk._bg
    static init(arg0: number[], arg1: number[]): void {
        field_9134 = arg0;
        field_9133 = new Array<{ cache: ArrayBuffer[]; available: number }>(field_9134.length);
        for (let var1 = 0; var1 < field_9134.length; var1++) {
            field_9133[var1] = {
                cache: new Array<ArrayBuffer>(arg1[var1]),
                available: 0
            };
        }
    }

    // 789 obf: f.ffk.l
    // 789 obf: f.ffk._hfl
    static method_6311(arg0: number): ArrayBuffer {
        if (field_9134 === undefined) {
            return new ArrayBuffer(arg0);
        }
        for (let var1 = 0; var1 < field_9134.length; var1++) {
            if (field_9134[var1] >= arg0) {
                const var2 = field_9133[var1];
                if (var2.available > 0) {
                    const var3 = var2.cache[--var2.available];
                    delete var2.cache[var2.available];
                    return var3;
                } else {
                    return new ArrayBuffer(field_9134[var1]);
                }
            }
        }
        throw new Error('2550 ' + arg0);
    }

    // 789 obf: f.ffk.j
    // 789 obf: f.ffk._hfm
    static method_6312(arg0: ArrayBuffer): undefined {
        if (field_9134 === undefined) {
            return;
        }
        for (let var1 = 0; var1 < field_9134.length; var1++) {
            if (arg0.byteLength === field_9134[var1]) {
                const var2 = field_9133[var1];
                if (var2.available < var2.cache.length) {
                    var2.cache[var2.available++] = arg0;
                }
                return;
            }
        }
        throw new Error('2551 ' + arg0.byteLength);
    }
}
// 789 obf: f.ffk.b
let field_9136: unknown[] | null = null;
// 789 obf: f.ffk.d
let field_9137 = null;
// 789 obf: f.ffk.c
const field_9138 = 1e3;
// 789 obf: f.ffk.e
const field_9139 = 1001;

// 789 obf: f.ffk.i
const method_6960 = (arg0: unknown): void => {
    field_9137 = arg0;
};

// 789 obf: f.ffk.h
const method_6961 = (arg0: unknown): void => {
    if (field_9136 === null) {
        field_9136 = new Array<unknown>(1);
        field_9136[0] = arg0;
    } else {
        field_9136[field_9136.length] = arg0;
    }
};

// 789 obf: f.ffk.m
const method_6962 = (arg0: {
    // 789 obf: f.data
    data: { messageType: number; suppliedBuffers: { size: number; buffers: ArrayBuffer[] }[] };
}): void => {
    const var1 = arg0.data.messageType;
    if (var1 === field_9138) {
    } else if (var1 === field_9139) {
        const var2 = arg0.data.suppliedBuffers;
        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = var2[var3].size;
            for (let var5 = 0; var5 < field_9134.length; var5++) {
                if (var4 === field_9134[var5]) {
                    const var6 = field_9133[var5];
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

// 789 obf: f.ffk.n
const method_6963 = (): void => {};
