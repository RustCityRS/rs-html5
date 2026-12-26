// 858 obf: f.dkt.d
let field_6555: ((arg0: unknown, arg1: unknown) => unknown) | undefined;

// 858 obf: f.dkt.h
// 858 obf: f.dkt
export class SortUtils {
    // 858 obf: f.dkt.i
    static #method_5148(arg0: number[], arg1: unknown[], arg2: number, arg3: number): void {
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
            SortUtils.#method_5148(arg0, arg1, arg2, var2 - 1);
            SortUtils.#method_5148(arg0, arg1, var2 + 1, arg3);
        }
    }

    // 858 obf: f.dkt.c
    static #method_5149(arg0: number[], arg1: unknown[], arg2: unknown[], arg3: number, arg4: number): void {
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
            SortUtils.#method_5149(arg0, arg1, arg2, arg3, var2 - 1);
            SortUtils.#method_5149(arg0, arg1, arg2, var2 + 1, arg4);
        }
    }

    private constructor() {}

    // 858 obf: f.dkt._hbz
    static readonly method_4683: (arg0: number[], arg1: unknown[], arg2: number, arg3: number) => void = SortUtils.#method_5148;

    // 858 obf: f.dkt._hca
    static readonly method_4684: (arg0: number[], arg1: unknown[], arg2: unknown[], arg3: number, arg4: number) => void =
        SortUtils.#method_5149;

    // 858 obf: f.dkt._hcb
    static method_4685(arg0: ((arg0: unknown, arg1: unknown) => unknown) | undefined, arg1: unknown[]): void {
        field_6558 = 0;
        field_6555 = arg0;
        (arg1.sort as ((arg0: typeof method_5150) => unknown[]) & typeof arg1.sort)(method_5150);
        for (let var1 = 2; var1 < arguments.length; var1++) {
            arguments[var1].sort(method_5151());
        }
        field_6557 = [];
        field_6555 = undefined;
    }
}
// 858 obf: f.dkt.k
let field_6557: unknown[] = [];
// 858 obf: f.dkt.l
let field_6558 = 0;

// 858 obf: f.dkt.g
const method_5150 = (arg0: unknown, arg1: unknown) => {
    return (field_6557[field_6558++] = field_6555!(arg0, arg1));
};
// 858 obf: f.dkt.e
let field_6559 = 0;

// 858 obf: f.dkt.a
const method_5151 = () => {
    field_6559 = 0;
    return method_5152;
};

// 858 obf: f.dkt.m
const method_5152 = () => {
    return field_6557[field_6559++];
};
