// 822 obf: bootstrap.qh.e
let field_4922: ((arg0: unknown, arg1: unknown) => unknown) | undefined;

// 822 obf: bootstrap.qh.k
// 822 obf: bootstrap.qh
export class SortUtils {
    // 822 obf: bootstrap.qh.g
    static #method_4442(arg0: number[], arg1: unknown[], arg2: number, arg3: number): void {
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
            SortUtils.#method_4442(arg0, arg1, arg2, var2 - 1);
            SortUtils.#method_4442(arg0, arg1, var2 + 1, arg3);
        }
    }

    // 822 obf: bootstrap.qh.d
    static #method_4443(arg0: number[], arg1: unknown[], arg2: unknown[], arg3: number, arg4: number): void {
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
            SortUtils.#method_4443(arg0, arg1, arg2, arg3, var2 - 1);
            SortUtils.#method_4443(arg0, arg1, arg2, var2 + 1, arg4);
        }
    }

    private constructor() {}

    // 822 obf: bootstrap.qh._fac
    static readonly method_1064: (arg0: number[], arg1: unknown[], arg2: number, arg3: number) => void = SortUtils.#method_4442;

    // 822 obf: bootstrap.qh._fad
    static readonly method_1065: (arg0: number[], arg1: unknown[], arg2: unknown[], arg3: number, arg4: number) => void =
        SortUtils.#method_4443;

    // 822 obf: bootstrap.qh._fae
    static method_1066(arg0: ((arg0: unknown, arg1: unknown) => unknown) | undefined, arg1: unknown[]): void {
        field_4925 = 0;
        field_4922 = arg0;
        (arg1.sort as ((arg0: typeof method_4444) => unknown[]) & typeof arg1.sort)(method_4444);
        for (let var1 = 2; var1 < arguments.length; var1++) {
            arguments[var1].sort(method_4445());
        }
        field_4924 = [];
        field_4922 = undefined;
    }
}
// 822 obf: bootstrap.qh.m
let field_4924: unknown[] = [];
// 822 obf: bootstrap.qh.b
let field_4925 = 0;

// 822 obf: bootstrap.qh.i
const method_4444 = (arg0: unknown, arg1: unknown) => {
    return (field_4924[field_4925++] = field_4922!(arg0, arg1));
};
// 822 obf: bootstrap.qh.h
let field_4926 = 0;

// 822 obf: bootstrap.qh.a
const method_4445 = () => {
    field_4926 = 0;
    return method_4446;
};

// 822 obf: bootstrap.qh.n
const method_4446 = () => {
    return field_4924[field_4926++];
};
