// 780 obf: bootstrap.gu.b
// 780 obf: bootstrap.gu
export class CreateNameValidateReply {
    private constructor() {}

    // 780 obf: bootstrap.gu._evh
    static readonly field_543: number = -2;

    // 780 obf: bootstrap.gu._evi
    static readonly field_3756: number = -3;

    // 780 obf: bootstrap.gu._evj
    static readonly field_2371: number = 2;

    // 780 obf: bootstrap.gu._evl
    static readonly field_3757: number = 3;

    // 780 obf: bootstrap.gu._lyt
    static readonly field_2382: number = 4;

    // 780 obf: bootstrap.gu._lyu
    static readonly field_3758: number = 5;

    // 780 obf: bootstrap.gu._lyw
    static readonly field_3759: number = 6;

    // 780 obf: bootstrap.gu._lyx
    static readonly field_3760: number = 7;

    // 780 obf: bootstrap.gu._lyz
    static readonly field_3761: number = 8;

    // 780 obf: bootstrap.gu._evq
    static method_3444: (arg0: number) => boolean;
}
// 780 obf: bootstrap.gu.c
const field_6112 = new Array<number>(20);
for (const var1 in CreateNameValidateReply) {
    field_6112[(CreateNameValidateReply as typeof CreateNameValidateReply & Record<string, number>)[var1]] = (
        CreateNameValidateReply as typeof CreateNameValidateReply & Record<string, number>
    )[var1];
}

// 780 obf: bootstrap.gu.a
const method_4738 = (arg0: number): boolean => {
    if (field_6112[arg0] === undefined) {
        return false;
    }
    return true;
};
// 780 obf: bootstrap.gu._evq
CreateNameValidateReply.method_3444 = method_4738;
