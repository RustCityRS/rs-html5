// 783 obf: bootstrap.ij.c
let field_5968: ((arg0: unknown, arg1: unknown) => unknown) | undefined;

// 783 obf: bootstrap.ij.f
// 783 obf: bootstrap.ij
export class SortUtils {
    // 783 obf: bootstrap.ij.k
    static #method_4693(arg0: number[], arg1: unknown[], arg2: number, arg3: number): void {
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
            SortUtils.#method_4693(arg0, arg1, arg2, var2 - 1);
            SortUtils.#method_4693(arg0, arg1, var2 + 1, arg3);
        }
    }

    private constructor() {}

    // 783 obf: bootstrap.ij._euo
    static readonly method_3304: (arg0: number[], arg1: unknown[], arg2: number, arg3: number) => void = SortUtils.#method_4693;

    // 783 obf: bootstrap.ij._euq
    static method_3305(arg0: number[], arg1: unknown[]): void {
        SortUtils.#method_4693(arg0, arg1, 0, arg0.length);
    }

    // 783 obf: bootstrap.ij._eus
    static method_3306(arg0: ((arg0: unknown, arg1: unknown) => unknown) | undefined, arg1: unknown[]): void {
        field_5971 = 0;
        field_5968 = arg0;
        (arg1.sort as ((arg0: typeof method_4694) => unknown[]) & typeof arg1.sort)(method_4694);
        for (let var1 = 2; var1 < arguments.length; var1++) {
            arguments[var1].sort(method_4695());
        }
        field_5970 = [];
        field_5968 = undefined;
    }
}
// 783 obf: bootstrap.ij.g
let field_5970: unknown[] = [];
// 783 obf: bootstrap.ij.b
let field_5971 = 0;

// 783 obf: bootstrap.ij.e
const method_4694 = (arg0: unknown, arg1: unknown) => {
    return (field_5970[field_5971++] = field_5968!(arg0, arg1));
};
// 783 obf: bootstrap.ij.d
let field_5972 = 0;

// 783 obf: bootstrap.ij.a
const method_4695 = () => {
    field_5972 = 0;
    return method_4696;
};

// 783 obf: bootstrap.ij.m
const method_4696 = () => {
    return field_5970[field_5972++];
};
