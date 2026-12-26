// 789 obf: bootstrap.bhm.c
// 789 obf: bootstrap.bhm
export class CreateAccountReply {
    private constructor() {}

    // 789 obf: bootstrap.bhm._ewr
    static readonly field_1405: number = -2;

    // 789 obf: bootstrap.bhm._ewt
    static readonly field_3752: number = -3;

    // 789 obf: bootstrap.bhm._ewv
    static readonly field_2774: number = 2;

    // 789 obf: bootstrap.bhm._ewx
    static readonly field_3753: number = 3;

    // 789 obf: bootstrap.bhm._kbc
    static readonly field_3450: number = 4;

    // 789 obf: bootstrap.bhm._kbd
    static readonly field_4052: number = 5;

    // 789 obf: bootstrap.bhm._kbf
    static readonly field_4053: number = 6;

    // 789 obf: bootstrap.bhm._kbh
    static readonly field_4054: number = 7;

    // 789 obf: bootstrap.bhm._kbj
    static readonly field_4055: number = 8;

    // 789 obf: bootstrap.bhm._kbk
    static readonly field_4056: number = 9;

    // 789 obf: bootstrap.bhm._kbm
    static readonly field_4057: number = 10;

    // 789 obf: bootstrap.bhm._exa
    static readonly field_3835: number = 20;

    // 789 obf: bootstrap.bhm._ewy
    static readonly field_3834: number = 21;

    // 789 obf: bootstrap.bhm._kbo
    static readonly field_4058: number = 30;

    // 789 obf: bootstrap.bhm._kbq
    static readonly field_4059: number = 31;

    // 789 obf: bootstrap.bhm._kbs
    static readonly field_4060: number = 32;

    // 789 obf: bootstrap.bhm._kbu
    static readonly field_4061: number = 33;

    // 789 obf: bootstrap.bhm._kbw
    static readonly field_4062: number = 34;

    // 789 obf: bootstrap.bhm._kby
    static readonly field_4063: number = 38;

    // 789 obf: bootstrap.bhm._exc
    static method_3405: (arg0: number) => boolean;
}
// 789 obf: bootstrap.bhm.b
const field_6414 = new Array<number>(40);
for (const var1 in CreateAccountReply) {
    field_6414[(CreateAccountReply as typeof CreateAccountReply & Record<string, number>)[var1]] = (
        CreateAccountReply as typeof CreateAccountReply & Record<string, number>
    )[var1];
}

// 789 obf: bootstrap.bhm.a
const method_5082 = (arg0: number): boolean => {
    if (field_6414[arg0] === undefined) {
        return false;
    }
    return true;
};
// 789 obf: bootstrap.bhm._exc
CreateAccountReply.method_3405 = method_5082;
