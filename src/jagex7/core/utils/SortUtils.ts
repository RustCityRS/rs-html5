// 855 obf: bootstrap.cx.b
let field_5626: ((arg0: unknown, arg1: unknown) => unknown) | undefined;

// 855 obf: bootstrap.cx.e
// 855 obf: bootstrap.cx
export class SortUtils {
    // 855 obf: bootstrap.cx.n
    static #method_4682(arg0: number[], arg1: unknown[], arg2: number, arg3: number): void {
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
            SortUtils.#method_4682(arg0, arg1, arg2, var2 - 1);
            SortUtils.#method_4682(arg0, arg1, var2 + 1, arg3);
        }
    }

    // 855 obf: bootstrap.cx.m
    static #method_4683(arg0: number[], arg1: unknown[], arg2: unknown[], arg3: number, arg4: number): void {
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
            SortUtils.#method_4683(arg0, arg1, arg2, arg3, var2 - 1);
            SortUtils.#method_4683(arg0, arg1, arg2, var2 + 1, arg4);
        }
    }

    private constructor() {}

    // 855 obf: bootstrap.cx._ewo
    static readonly method_1910: (arg0: number[], arg1: unknown[], arg2: number, arg3: number) => void = SortUtils.#method_4682;

    // 855 obf: bootstrap.cx._ewp
    static readonly method_1911: (arg0: number[], arg1: unknown[], arg2: unknown[], arg3: number, arg4: number) => void =
        SortUtils.#method_4683;

    // 855 obf: bootstrap.cx._ewr
    static method_1912(arg0: ((arg0: unknown, arg1: unknown) => unknown) | undefined, arg1: unknown[]): void {
        field_5629 = 0;
        field_5626 = arg0;
        (arg1.sort as ((arg0: typeof method_4684) => unknown[]) & typeof arg1.sort)(method_4684);
        for (let var1 = 2; var1 < arguments.length; var1++) {
            arguments[var1].sort(method_4685());
        }
        field_5628 = [];
        field_5626 = undefined;
    }
}
// 855 obf: bootstrap.cx.g
let field_5628: unknown[] = [];
// 855 obf: bootstrap.cx.h
let field_5629 = 0;

// 855 obf: bootstrap.cx.d
const method_4684 = (arg0: unknown, arg1: unknown) => {
    return (field_5628[field_5629++] = field_5626!(arg0, arg1));
};
// 855 obf: bootstrap.cx.c
let field_5630 = 0;

// 855 obf: bootstrap.cx.a
const method_4685 = () => {
    field_5630 = 0;
    return method_4686;
};

// 855 obf: bootstrap.cx.i
const method_4686 = () => {
    return field_5628[field_5630++];
};
