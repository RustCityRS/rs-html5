// 854 obf: bootstrap.bjd.c
// 854 obf: bootstrap.bjd
export class CreateSuggestNameStatus {
    private constructor() {}

    // 854 obf: bootstrap.bjd._exp
    static readonly field_648: number = -2;

    // 854 obf: bootstrap.bjd._exr
    static readonly field_3439: number = -3;

    // 854 obf: bootstrap.bjd._exs
    static readonly field_2027: number = 2;

    // 854 obf: bootstrap.bjd._exu
    static readonly field_3440: number = 3;

    // 854 obf: bootstrap.bjd._qnz
    static readonly field_3441: number = 4;

    // 854 obf: bootstrap.bjd._exy
    static method_3015: (arg0: number) => boolean;
}
// 854 obf: bootstrap.bjd.b
const field_6180 = new Array<number>(10);
for (const var1 in CreateSuggestNameStatus) {
    field_6180[(CreateSuggestNameStatus as typeof CreateSuggestNameStatus & Record<string, number>)[var1]] = (
        CreateSuggestNameStatus as typeof CreateSuggestNameStatus & Record<string, number>
    )[var1];
}

// 854 obf: bootstrap.bjd.a
const method_4861 = (arg0: number): boolean => {
    if (field_6180[arg0] === undefined) {
        return false;
    }
    return true;
};
// 854 obf: bootstrap.bjd._exy
CreateSuggestNameStatus.method_3015 = method_4861;
