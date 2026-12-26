// 858 obf: bootstrap.ot.b
let field_3645: ((arg0: unknown, arg1: unknown) => unknown) | undefined;

// 858 obf: bootstrap.ot.e
// 858 obf: bootstrap.ot
export class SortUtils {
    // 858 obf: bootstrap.ot.n
    static #method_3430(arg0: number[], arg1: unknown[], arg2: number, arg3: number): void {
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
            SortUtils.#method_3430(arg0, arg1, arg2, var2 - 1);
            SortUtils.#method_3430(arg0, arg1, var2 + 1, arg3);
        }
    }

    // 858 obf: bootstrap.ot.k
    static #method_3431(arg0: number[], arg1: unknown[], arg2: unknown[], arg3: number, arg4: number): void {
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
            SortUtils.#method_3431(arg0, arg1, arg2, arg3, var2 - 1);
            SortUtils.#method_3431(arg0, arg1, arg2, var2 + 1, arg4);
        }
    }

    private constructor() {}

    // 858 obf: bootstrap.ot._ews
    static readonly method_1165: (arg0: number[], arg1: unknown[], arg2: number, arg3: number) => void = SortUtils.#method_3430;

    // 858 obf: bootstrap.ot._ewu
    static readonly method_1166: (arg0: number[], arg1: unknown[], arg2: unknown[], arg3: number, arg4: number) => void =
        SortUtils.#method_3431;

    // 858 obf: bootstrap.ot._eww
    static method_1167(arg0: ((arg0: unknown, arg1: unknown) => unknown) | undefined, arg1: unknown[]): void {
        field_3648 = 0;
        field_3645 = arg0;
        (arg1.sort as ((arg0: typeof method_3432) => unknown[]) & typeof arg1.sort)(method_3432);
        for (let var1 = 2; var1 < arguments.length; var1++) {
            arguments[var1].sort(method_3433());
        }
        field_3647 = [];
        field_3645 = undefined;
    }
}
// 858 obf: bootstrap.ot.g
let field_3647: unknown[] = [];
// 858 obf: bootstrap.ot.h
let field_3648 = 0;

// 858 obf: bootstrap.ot.d
const method_3432 = (arg0: unknown, arg1: unknown) => {
    return (field_3647[field_3648++] = field_3645!(arg0, arg1));
};
// 858 obf: bootstrap.ot.c
let field_3649 = 0;

// 858 obf: bootstrap.ot.a
const method_3433 = () => {
    field_3649 = 0;
    return method_3434;
};

// 858 obf: bootstrap.ot.m
const method_3434 = () => {
    return field_3647[field_3649++];
};
