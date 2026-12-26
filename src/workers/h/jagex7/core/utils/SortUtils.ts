// 855 obf: h.fcw.d
let field_9729: ((arg0: unknown, arg1: unknown) => unknown) | undefined;

// 855 obf: h.fcw.h
// 855 obf: h.fcw
export class SortUtils {
    // 855 obf: h.fcw.i
    static #method_7263(arg0: number[], arg1: unknown[], arg2: number, arg3: number): void {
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
            SortUtils.#method_7263(arg0, arg1, arg2, var2 - 1);
            SortUtils.#method_7263(arg0, arg1, var2 + 1, arg3);
        }
    }

    // 855 obf: h.fcw.c
    static #method_7264(arg0: number[], arg1: unknown[], arg2: unknown[], arg3: number, arg4: number): void {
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
            SortUtils.#method_7264(arg0, arg1, arg2, arg3, var2 - 1);
            SortUtils.#method_7264(arg0, arg1, arg2, var2 + 1, arg4);
        }
    }

    private constructor() {}

    // 855 obf: h.fcw._hbz
    static readonly method_6931: (arg0: number[], arg1: unknown[], arg2: number, arg3: number) => void = SortUtils.#method_7263;

    // 855 obf: h.fcw._internal_hca
    static readonly _internal_hca: (arg0: number[], arg1: unknown[], arg2: unknown[], arg3: number, arg4: number) => void =
        SortUtils.#method_7264;

    // 855 obf: h.fcw._internal_hcb
    static _internal_hcb(arg0: ((arg0: unknown, arg1: unknown) => unknown) | undefined, arg1: unknown[]): void {
        field_9732 = 0;
        field_9729 = arg0;
        (arg1.sort as ((arg0: typeof method_7265) => unknown[]) & typeof arg1.sort)(method_7265);
        for (let var1 = 2; var1 < arguments.length; var1++) {
            arguments[var1].sort(method_7266());
        }
        field_9731 = [];
        field_9729 = undefined;
    }
}
// 855 obf: h.fcw.k
let field_9731: unknown[] = [];
// 855 obf: h.fcw.l
let field_9732 = 0;

// 855 obf: h.fcw.g
const method_7265 = (arg0: unknown, arg1: unknown) => {
    return (field_9731[field_9732++] = field_9729!(arg0, arg1));
};
// 855 obf: h.fcw.e
let field_9733 = 0;

// 855 obf: h.fcw.a
const method_7266 = () => {
    field_9733 = 0;
    return method_7267;
};

// 855 obf: h.fcw.m
const method_7267 = () => {
    return field_9731[field_9733++];
};
