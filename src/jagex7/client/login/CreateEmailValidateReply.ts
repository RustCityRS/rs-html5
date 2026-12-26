// 780 obf: bootstrap.fw.b
// 780 obf: bootstrap.fw
export class CreateEmailValidateReply {
    private constructor() {}

    // 780 obf: bootstrap.fw._evh
    static readonly field_543: number = -2;

    // 780 obf: bootstrap.fw._evi
    static readonly field_3756: number = -3;

    // 780 obf: bootstrap.fw._evj
    static readonly field_2371: number = 2;

    // 780 obf: bootstrap.fw._evl
    static readonly field_3757: number = 3;

    // 780 obf: bootstrap.fw._evn
    static readonly field_3771: number = 21;

    // 780 obf: bootstrap.fw._evo
    static readonly field_3770: number = 20;

    // 780 obf: bootstrap.fw._evq
    static method_3444: (arg0: number) => boolean;
}
// 780 obf: bootstrap.fw.c
const field_6124 = new Array<number>(10);
for (const var1 in CreateEmailValidateReply) {
    field_6124[(CreateEmailValidateReply as typeof CreateEmailValidateReply & Record<string, number>)[var1]] = (
        CreateEmailValidateReply as typeof CreateEmailValidateReply & Record<string, number>
    )[var1];
}

// 780 obf: bootstrap.fw.a
const method_4741 = (arg0: number): boolean => {
    if (field_6124[arg0] === undefined) {
        return false;
    }
    return true;
};
// 780 obf: bootstrap.fw._evq
CreateEmailValidateReply.method_3444 = method_4741;
