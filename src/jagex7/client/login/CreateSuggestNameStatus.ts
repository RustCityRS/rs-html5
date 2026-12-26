// 789 obf: bootstrap.vt.c
// 789 obf: bootstrap.vt
export class CreateSuggestNameStatus {
    private constructor() {}

    // 789 obf: bootstrap.vt._ewr
    static readonly field_1405: number = -2;

    // 789 obf: bootstrap.vt._ewt
    static readonly field_3752: number = -3;

    // 789 obf: bootstrap.vt._ewv
    static readonly field_2774: number = 2;

    // 789 obf: bootstrap.vt._ewx
    static readonly field_3753: number = 3;

    // 789 obf: bootstrap.vt._pwe
    static readonly field_3754: number = 4;

    // 789 obf: bootstrap.vt._exc
    static method_3405: (arg0: number) => boolean;
}
// 789 obf: bootstrap.vt.b
const field_6136 = new Array<number>(10);
for (const var1 in CreateSuggestNameStatus) {
    field_6136[(CreateSuggestNameStatus as typeof CreateSuggestNameStatus & Record<string, number>)[var1]] = (
        CreateSuggestNameStatus as typeof CreateSuggestNameStatus & Record<string, number>
    )[var1];
}

// 789 obf: bootstrap.vt.a
const method_4777 = (arg0: number): boolean => {
    if (field_6136[arg0] === undefined) {
        return false;
    }
    return true;
};
// 789 obf: bootstrap.vt._exc
CreateSuggestNameStatus.method_3405 = method_4777;
