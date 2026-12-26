// 780 obf: bootstrap.boc.b
let field_5885: ((arg0: unknown, arg1: unknown) => unknown) | undefined;

// 780 obf: bootstrap.boc.e
// 780 obf: bootstrap.boc
export class SortUtils {
    // 780 obf: bootstrap.boc.m
    static #method_4655(arg0: number[], arg1: unknown[], arg2: number, arg3: number): void {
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
            SortUtils.#method_4655(arg0, arg1, arg2, var2 - 1);
            SortUtils.#method_4655(arg0, arg1, var2 + 1, arg3);
        }
    }

    private constructor() {}

    // 780 obf: bootstrap.boc._evb
    static readonly method_3208: (arg0: number[], arg1: unknown[], arg2: number, arg3: number) => void = SortUtils.#method_4655;

    // 780 obf: bootstrap.boc._evd
    static method_3209(arg0: number[], arg1: unknown[]): void {
        SortUtils.#method_4655(arg0, arg1, 0, arg0.length);
    }

    // 780 obf: bootstrap.boc._evf
    static method_3210(arg0: ((arg0: unknown, arg1: unknown) => unknown) | undefined, arg1: unknown[]): void {
        field_5888 = 0;
        field_5885 = arg0;
        (arg1.sort as ((arg0: typeof method_4656) => unknown[]) & typeof arg1.sort)(method_4656);
        for (let var1 = 2; var1 < arguments.length; var1++) {
            arguments[var1].sort(method_4657());
        }
        field_5887 = [];
        field_5885 = undefined;
    }
}
// 780 obf: bootstrap.boc.f
let field_5887: unknown[] = [];
// 780 obf: bootstrap.boc.h
let field_5888 = 0;

// 780 obf: bootstrap.boc.d
const method_4656 = (arg0: unknown, arg1: unknown) => {
    return (field_5887[field_5888++] = field_5885!(arg0, arg1));
};
// 780 obf: bootstrap.boc.c
let field_5889 = 0;

// 780 obf: bootstrap.boc.a
const method_4657 = () => {
    field_5889 = 0;
    return method_4658;
};

// 780 obf: bootstrap.boc.i
const method_4658 = () => {
    return field_5887[field_5889++];
};
