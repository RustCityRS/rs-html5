// 789 obf: bootstrap.bwn.c
// 789 obf: bootstrap.bwn
export class CreateConnectReply {
    private constructor() {}

    // 789 obf: bootstrap.bwn._wbp
    static readonly field_4108: number = -1;

    // 789 obf: bootstrap.bwn._ewr
    static readonly field_1405: number = -2;

    // 789 obf: bootstrap.bwn._ewt
    static readonly field_3752: number = -3;

    // 789 obf: bootstrap.bwn._wbq
    static readonly field_4109: number = -4;

    // 789 obf: bootstrap.bwn._lkq
    static readonly field_4110: number = -5;

    // 789 obf: bootstrap.bwn._ewv
    static readonly field_2774: number = 2;

    // 789 obf: bootstrap.bwn._ewx
    static readonly field_3753: number = 3;

    // 789 obf: bootstrap.bwn._wbs
    static readonly field_4111: number = 7;

    // 789 obf: bootstrap.bwn._kbk
    static readonly field_4056: number = 9;

    // 789 obf: bootstrap.bwn._wbt
    static readonly field_4112: number = 37;

    // 789 obf: bootstrap.bwn._exc
    static method_3405: (arg0: number) => boolean;
}
// 789 obf: bootstrap.bwn.b
const field_6442 = new Array<number>(40);
for (const var1 in CreateConnectReply) {
    field_6442[(CreateConnectReply as typeof CreateConnectReply & Record<string, number>)[var1]] = (
        CreateConnectReply as typeof CreateConnectReply & Record<string, number>
    )[var1];
}

// 789 obf: bootstrap.bwn.a
const method_5095 = (arg0: number): boolean => {
    if (field_6442[arg0] === undefined) {
        return false;
    }
    return true;
};
// 789 obf: bootstrap.bwn._exc
CreateConnectReply.method_3405 = method_5095;
