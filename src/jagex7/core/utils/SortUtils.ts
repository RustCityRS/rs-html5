// 789 obf: bootstrap.bbg.b
let field_6240: ((arg0: unknown, arg1: unknown) => unknown) | undefined;

// 789 obf: bootstrap.bbg.e
// 789 obf: bootstrap.bbg
export class SortUtils {
    // 789 obf: bootstrap.bbg.m
    static #method_4845(arg0: number[], arg1: unknown[], arg2: number, arg3: number): void {
        if (arg2 < arg3) {
            const var1 = (arg2 + arg3) / 2;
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
            SortUtils.#method_4845(arg0, arg1, arg2, var2 - 1);
            SortUtils.#method_4845(arg0, arg1, var2 + 1, arg3);
        }
    }

    private constructor() {}

    // 789 obf: bootstrap.bbg._ewn
    static readonly method_3571: (arg0: number[], arg1: unknown[], arg2: number, arg3: number) => void = SortUtils.#method_4845;

    // 789 obf: bootstrap.bbg._ewo
    static method_3572(arg0: number[], arg1: unknown[]): void {
        SortUtils.#method_4845(arg0, arg1, 0, arg0.length);
    }

    // 789 obf: bootstrap.bbg._ewq
    static method_3573(arg0: ((arg0: unknown, arg1: unknown) => unknown) | undefined, arg1: unknown[]): void {
        field_6243 = 0;
        field_6240 = arg0;
        (arg1.sort as ((arg0: typeof method_4846) => unknown[]) & typeof arg1.sort)(method_4846);
        for (let var1 = 2; var1 < arguments.length; var1++) {
            arguments[var1].sort(method_4847());
        }
        field_6242 = [];
        field_6240 = undefined;
    }
}
// 789 obf: bootstrap.bbg.f
let field_6242: unknown[] = [];
// 789 obf: bootstrap.bbg.h
let field_6243 = 0;

// 789 obf: bootstrap.bbg.d
const method_4846 = (arg0: unknown, arg1: unknown) => {
    return (field_6242[field_6243++] = field_6240!(arg0, arg1));
};
// 789 obf: bootstrap.bbg.c
let field_6244 = 0;

// 789 obf: bootstrap.bbg.a
const method_4847 = () => {
    field_6244 = 0;
    return method_4848;
};

// 789 obf: bootstrap.bbg.g
const method_4848 = () => {
    return field_6242[field_6244++];
};
