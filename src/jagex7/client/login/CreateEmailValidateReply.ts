// 789 obf: bootstrap.cbb.c
// 789 obf: bootstrap.cbb
export class CreateEmailValidateReply {
    private constructor() {}

    // 789 obf: bootstrap.cbb._ewr
    static readonly field_1405: number = -2;

    // 789 obf: bootstrap.cbb._ewt
    static readonly field_3752: number = -3;

    // 789 obf: bootstrap.cbb._ewv
    static readonly field_2774: number = 2;

    // 789 obf: bootstrap.cbb._ewx
    static readonly field_3753: number = 3;

    // 789 obf: bootstrap.cbb._ewy
    static readonly field_3834: number = 21;

    // 789 obf: bootstrap.cbb._exa
    static readonly field_3835: number = 20;

    // 789 obf: bootstrap.cbb._exc
    static method_3405: (arg0: number) => boolean;
}
// 789 obf: bootstrap.cbb.b
const field_6259 = new Array<number>(10);
for (const var1 in CreateEmailValidateReply) {
    field_6259[(CreateEmailValidateReply as typeof CreateEmailValidateReply & Record<string, number>)[var1]] = (
        CreateEmailValidateReply as typeof CreateEmailValidateReply & Record<string, number>
    )[var1];
}

// 789 obf: bootstrap.cbb.a
const method_4852 = (arg0: number): boolean => {
    if (field_6259[arg0] === undefined) {
        return false;
    }
    return true;
};
// 789 obf: bootstrap.cbb._exc
CreateEmailValidateReply.method_3405 = method_4852;
