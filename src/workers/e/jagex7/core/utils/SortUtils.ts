// 822 obf: e.dkt.d
let field_8299: ((arg0: unknown, arg1: unknown) => unknown) | undefined;

// 822 obf: e.dkt.h
// 822 obf: e.dkt
export class SortUtils {
    // 822 obf: e.dkt.i
    static #method_6347(arg0: number[], arg1: unknown[], arg2: number, arg3: number): void {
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
            SortUtils.#method_6347(arg0, arg1, arg2, var2 - 1);
            SortUtils.#method_6347(arg0, arg1, var2 + 1, arg3);
        }
    }

    // 822 obf: e.dkt.c
    static #method_6348(arg0: number[], arg1: unknown[], arg2: unknown[], arg3: number, arg4: number): void {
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
            SortUtils.#method_6348(arg0, arg1, arg2, arg3, var2 - 1);
            SortUtils.#method_6348(arg0, arg1, arg2, var2 + 1, arg4);
        }
    }

    private constructor() {}

    // 822 obf: e.dkt._hbz
    static readonly method_5884: (arg0: number[], arg1: unknown[], arg2: number, arg3: number) => void = SortUtils.#method_6347;

    // 822 obf: e.dkt._hca
    static readonly method_5885: (arg0: number[], arg1: unknown[], arg2: unknown[], arg3: number, arg4: number) => void =
        SortUtils.#method_6348;

    // 822 obf: e.dkt._hcb
    static method_5886(arg0: ((arg0: unknown, arg1: unknown) => unknown) | undefined, arg1: unknown[]): void {
        field_8302 = 0;
        field_8299 = arg0;
        (arg1.sort as ((arg0: typeof method_6349) => unknown[]) & typeof arg1.sort)(method_6349);
        for (let var1 = 2; var1 < arguments.length; var1++) {
            arguments[var1].sort(method_6350());
        }
        field_8301 = [];
        field_8299 = undefined;
    }
}
// 822 obf: e.dkt.k
let field_8301: unknown[] = [];
// 822 obf: e.dkt.l
let field_8302 = 0;

// 822 obf: e.dkt.g
const method_6349 = (arg0: unknown, arg1: unknown) => {
    return (field_8301[field_8302++] = field_8299!(arg0, arg1));
};
// 822 obf: e.dkt.e
let field_8303 = 0;

// 822 obf: e.dkt.a
const method_6350 = () => {
    field_8303 = 0;
    return method_6351;
};

// 822 obf: e.dkt.m
const method_6351 = () => {
    return field_8301[field_8303++];
};
