// 780 obf: bootstrap.mc.b
// 780 obf: bootstrap.mc
export class CreateSuggestNameStatus {
    private constructor() {}

    // 780 obf: bootstrap.mc._evh
    static readonly field_543: number = -2;

    // 780 obf: bootstrap.mc._evi
    static readonly field_3756: number = -3;

    // 780 obf: bootstrap.mc._evj
    static readonly field_2371: number = 2;

    // 780 obf: bootstrap.mc._evl
    static readonly field_3757: number = 3;

    // 780 obf: bootstrap.mc._pnw
    static readonly field_3779: number = 4;

    // 780 obf: bootstrap.mc._evq
    static method_3444: (arg0: number) => boolean;
}
// 780 obf: bootstrap.mc.c
const field_6126 = new Array<number>(10);
for (const var1 in CreateSuggestNameStatus) {
    field_6126[(CreateSuggestNameStatus as typeof CreateSuggestNameStatus & Record<string, number>)[var1]] = (
        CreateSuggestNameStatus as typeof CreateSuggestNameStatus & Record<string, number>
    )[var1];
}

// 780 obf: bootstrap.mc.a
const method_4742 = (arg0: number): boolean => {
    if (field_6126[arg0] === undefined) {
        return false;
    }
    return true;
};
// 780 obf: bootstrap.mc._evq
CreateSuggestNameStatus.method_3444 = method_4742;
