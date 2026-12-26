// 780 obf: bootstrap.bem.b
// 780 obf: bootstrap.bem
export class CreateConnectReply {
    private constructor() {}

    // 780 obf: bootstrap.bem._vmt
    static readonly field_3841: number = -1;

    // 780 obf: bootstrap.bem._evh
    static readonly field_543: number = -2;

    // 780 obf: bootstrap.bem._evi
    static readonly field_3756: number = -3;

    // 780 obf: bootstrap.bem._vmu
    static readonly field_3842: number = -4;

    // 780 obf: bootstrap.bem._lgq
    static readonly field_3843: number = -5;

    // 780 obf: bootstrap.bem._evj
    static readonly field_2371: number = 2;

    // 780 obf: bootstrap.bem._evl
    static readonly field_3757: number = 3;

    // 780 obf: bootstrap.bem._vmv
    static readonly field_3844: number = 7;

    // 780 obf: bootstrap.bem._jyb
    static readonly field_3768: number = 9;

    // 780 obf: bootstrap.bem._vmw
    static readonly field_3845: number = 37;

    // 780 obf: bootstrap.bem._evq
    static method_3444: (arg0: number) => boolean;
}
// 780 obf: bootstrap.bem.c
const field_6291 = new Array<number>(40);
for (const var1 in CreateConnectReply) {
    field_6291[(CreateConnectReply as typeof CreateConnectReply & Record<string, number>)[var1]] = (
        CreateConnectReply as typeof CreateConnectReply & Record<string, number>
    )[var1];
}

// 780 obf: bootstrap.bem.a
const method_4806 = (arg0: number): boolean => {
    if (field_6291[arg0] === undefined) {
        return false;
    }
    return true;
};
// 780 obf: bootstrap.bem._evq
CreateConnectReply.method_3444 = method_4806;
