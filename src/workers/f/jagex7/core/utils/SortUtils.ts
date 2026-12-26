// 831 obf: f.fcw.d
let field_9799: ((arg0: unknown, arg1: unknown) => unknown) | undefined;

// 831 obf: f.fcw.h
// 831 obf: f.fcw
export class SortUtils {
    // 831 obf: f.fcw.i
    static #method_7252(arg0: number[], arg1: unknown[], arg2: number, arg3: number): void {
        if (arg2 < arg3) {
            const var1 = Math.floor((arg2 + arg3) / 2);
            let var2 = arg2;
            const var3 = arg0[var1];
            arg0[var1] = arg0[arg3];
            arg0[arg3] = var3;
            const var4 = arg1[var1];
            arg1[var1] = arg1[arg3];
            arg1[arg3] = var4;
            const var5 = var3 === Number.MAX_VALUE ? 0 : 1;
            for (let var6 = arg2; var6 < arg3; var6++) {
                if (arg0[var6] < var3 + (var6 & var5)) {
                    const var7 = arg0[var6];
                    arg0[var6] = arg0[var2];
                    arg0[var2] = var7;
                    const var8 = arg1[var6];
                    arg1[var6] = arg1[var2];
                    arg1[var2++] = var8;
                    continue;
                }
            }
            arg0[arg3] = arg0[var2];
            arg0[var2] = var3;
            arg1[arg3] = arg1[var2];
            arg1[var2] = var4;
            SortUtils.#method_7252(arg0, arg1, arg2, var2 - 1);
            SortUtils.#method_7252(arg0, arg1, var2 + 1, arg3);
        }
    }

    // 831 obf: f.fcw.c
    static #method_7253(arg0: number[], arg1: unknown[], arg2: unknown[], arg3: number, arg4: number): void {
        if (arg3 < arg4) {
            const var1 = Math.floor((arg3 + arg4) / 2);
            let var2 = arg3;
            const var3 = arg0[var1];
            arg0[var1] = arg0[arg4];
            arg0[arg4] = var3;
            const var4 = arg1[var1];
            arg1[var1] = arg1[arg4];
            arg1[arg4] = var4;
            const var5 = arg2[var1];
            arg2[var1] = arg2[arg4];
            arg2[arg4] = var5;
            const var6 = var3 === Number.MAX_VALUE ? 0 : 1;
            for (let var7 = arg3; var7 < arg4; var7++) {
                if (arg0[var7] < var3 + (var7 & var6)) {
                    const var8 = arg0[var7];
                    arg0[var7] = arg0[var2];
                    arg0[var2] = var8;
                    const var9 = arg1[var7];
                    arg1[var7] = arg1[var2];
                    arg1[var2] = var9;
                    const var10 = arg2[var7];
                    arg2[var7] = arg2[var2];
                    arg2[var2] = var10;
                    ++var2;
                    continue;
                }
            }
            arg0[arg4] = arg0[var2];
            arg0[var2] = var3;
            arg1[arg4] = arg1[var2];
            arg1[var2] = var4;
            arg2[arg4] = arg2[var2];
            arg2[var2] = var5;
            SortUtils.#method_7253(arg0, arg1, arg2, arg3, var2 - 1);
            SortUtils.#method_7253(arg0, arg1, arg2, var2 + 1, arg4);
        }
    }

    private constructor() {}

    // 831 obf: f.fcw._hbz
    static readonly method_6918: (arg0: number[], arg1: unknown[], arg2: number, arg3: number) => void = SortUtils.#method_7252;

    // 831 obf: f.fcw._hca
    static readonly method_6919: (arg0: number[], arg1: unknown[], arg2: unknown[], arg3: number, arg4: number) => void =
        SortUtils.#method_7253;

    // 831 obf: f.fcw._hcb
    static method_6920(arg0: ((arg0: unknown, arg1: unknown) => unknown) | undefined, arg1: unknown[]): void {
        field_9802 = 0;
        field_9799 = arg0;
        (arg1.sort as ((arg0: typeof method_7254) => unknown[]) & typeof arg1.sort)(method_7254);
        for (let var1 = 2; var1 < arguments.length; var1++) {
            arguments[var1].sort(method_7255());
        }
        field_9801 = [];
        field_9799 = undefined;
    }
}
// 831 obf: f.fcw.k
let field_9801: unknown[] = [];
// 831 obf: f.fcw.l
let field_9802 = 0;

// 831 obf: f.fcw.g
const method_7254 = (arg0: unknown, arg1: unknown) => {
    return (field_9801[field_9802++] = field_9799!(arg0, arg1));
};
// 831 obf: f.fcw.e
let field_9803 = 0;

// 831 obf: f.fcw.a
const method_7255 = () => {
    field_9803 = 0;
    return method_7256;
};

// 831 obf: f.fcw.m
const method_7256 = () => {
    return field_9801[field_9803++];
};
