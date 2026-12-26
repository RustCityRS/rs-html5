// 789 obf: bootstrap.bie.c
// 789 obf: bootstrap.bie
export class CreateNameValidateReply {
    private constructor() {}

    // 789 obf: bootstrap.bie._ewr
    static readonly field_1405: number = -2;

    // 789 obf: bootstrap.bie._ewt
    static readonly field_3752: number = -3;

    // 789 obf: bootstrap.bie._ewv
    static readonly field_2774: number = 2;

    // 789 obf: bootstrap.bie._ewx
    static readonly field_3753: number = 3;

    // 789 obf: bootstrap.bie._dzx
    static readonly field_2785: number = 4;

    // 789 obf: bootstrap.bie._mdb
    static readonly field_4113: number = 5;

    // 789 obf: bootstrap.bie._mdd
    static readonly field_4114: number = 6;

    // 789 obf: bootstrap.bie._mdf
    static readonly field_4115: number = 7;

    // 789 obf: bootstrap.bie._mdh
    static readonly field_4116: number = 8;

    // 789 obf: bootstrap.bie._exc
    static method_3405: (arg0: number) => boolean;
}
// 789 obf: bootstrap.bie.b
const field_6444 = new Array<number>(20);
for (const var1 in CreateNameValidateReply) {
    field_6444[(CreateNameValidateReply as typeof CreateNameValidateReply & Record<string, number>)[var1]] = (
        CreateNameValidateReply as typeof CreateNameValidateReply & Record<string, number>
    )[var1];
}

// 789 obf: bootstrap.bie.a
const method_5096 = (arg0: number): boolean => {
    if (field_6444[arg0] === undefined) {
        return false;
    }
    return true;
};
// 789 obf: bootstrap.bie._exc
CreateNameValidateReply.method_3405 = method_5096;
