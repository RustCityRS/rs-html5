// 854 obf: bootstrap.bzy.c
// 854 obf: bootstrap.bzy
export class CreateEmailValidateReply {
    private constructor() {}

    // 854 obf: bootstrap.bzy._exp
    static readonly field_648: number = -2;

    // 854 obf: bootstrap.bzy._exr
    static readonly field_3439: number = -3;

    // 854 obf: bootstrap.bzy._exs
    static readonly field_2027: number = 2;

    // 854 obf: bootstrap.bzy._exu
    static readonly field_3440: number = 3;

    // 854 obf: bootstrap.bzy._exv
    static readonly field_3563: number = 21;

    // 854 obf: bootstrap.bzy._exx
    static readonly field_3564: number = 20;

    // 854 obf: bootstrap.bzy._exy
    static method_3015: (arg0: number) => boolean;
}
// 854 obf: bootstrap.bzy.b
const field_6239 = new Array<number>(10);
for (const var1 in CreateEmailValidateReply) {
    field_6239[(CreateEmailValidateReply as typeof CreateEmailValidateReply & Record<string, number>)[var1]] = (
        CreateEmailValidateReply as typeof CreateEmailValidateReply & Record<string, number>
    )[var1];
}

// 854 obf: bootstrap.bzy.a
const method_5009 = (arg0: number): boolean => {
    if (field_6239[arg0] === undefined) {
        return false;
    }
    return true;
};
// 854 obf: bootstrap.bzy._exy
CreateEmailValidateReply.method_3015 = method_5009;
