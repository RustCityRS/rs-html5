// 780 obf: bootstrap.byr.b
// 780 obf: bootstrap.byr
export class CreateAccountReply {
    private constructor() {}

    // 780 obf: bootstrap.byr._evh
    static readonly field_543: number = -2;

    // 780 obf: bootstrap.byr._evi
    static readonly field_3756: number = -3;

    // 780 obf: bootstrap.byr._evj
    static readonly field_2371: number = 2;

    // 780 obf: bootstrap.byr._evl
    static readonly field_3757: number = 3;

    // 780 obf: bootstrap.byr._jxu
    static readonly field_3763: number = 4;

    // 780 obf: bootstrap.byr._jxw
    static readonly field_3764: number = 5;

    // 780 obf: bootstrap.byr._jxy
    static readonly field_3765: number = 6;

    // 780 obf: bootstrap.byr._jxz
    static readonly field_3766: number = 7;

    // 780 obf: bootstrap.byr._jya
    static readonly field_3767: number = 8;

    // 780 obf: bootstrap.byr._jyb
    static readonly field_3768: number = 9;

    // 780 obf: bootstrap.byr._jyd
    static readonly field_3769: number = 10;

    // 780 obf: bootstrap.byr._evo
    static readonly field_3770: number = 20;

    // 780 obf: bootstrap.byr._evn
    static readonly field_3771: number = 21;

    // 780 obf: bootstrap.byr._jyf
    static readonly field_3772: number = 30;

    // 780 obf: bootstrap.byr._jyg
    static readonly field_3773: number = 31;

    // 780 obf: bootstrap.byr._jyh
    static readonly field_3774: number = 32;

    // 780 obf: bootstrap.byr._jyj
    static readonly field_3775: number = 33;

    // 780 obf: bootstrap.byr._jyl
    static readonly field_3776: number = 34;

    // 780 obf: bootstrap.byr._jym
    static readonly field_3777: number = 38;

    // 780 obf: bootstrap.byr._evq
    static method_3444: (arg0: number) => boolean;
}
// 780 obf: bootstrap.byr.c
const field_6122 = new Array<number>(40);
for (const var1 in CreateAccountReply) {
    field_6122[(CreateAccountReply as typeof CreateAccountReply & Record<string, number>)[var1]] = (
        CreateAccountReply as typeof CreateAccountReply & Record<string, number>
    )[var1];
}

// 780 obf: bootstrap.byr.a
const method_4739 = (arg0: number): boolean => {
    if (field_6122[arg0] === undefined) {
        return false;
    }
    return true;
};
// 780 obf: bootstrap.byr._evq
CreateAccountReply.method_3444 = method_4739;
