// 854 obf: bootstrap.vm.c
// 854 obf: bootstrap.vm
export class CreateAccountReply {
    private constructor() {}

    // 854 obf: bootstrap.vm._exp
    static readonly field_648: number = -2;

    // 854 obf: bootstrap.vm._exr
    static readonly field_3439: number = -3;

    // 854 obf: bootstrap.vm._exs
    static readonly field_2027: number = 2;

    // 854 obf: bootstrap.vm._exu
    static readonly field_3440: number = 3;

    // 854 obf: bootstrap.vm._kja
    static readonly field_2613: number = 4;

    // 854 obf: bootstrap.vm._kjc
    static readonly field_3669: number = 5;

    // 854 obf: bootstrap.vm._kjd
    static readonly field_3670: number = 6;

    // 854 obf: bootstrap.vm._kjf
    static readonly field_3671: number = 7;

    // 854 obf: bootstrap.vm._kjh
    static readonly field_3672: number = 8;

    // 854 obf: bootstrap.vm._kji
    static readonly field_3529: number = 9;

    // 854 obf: bootstrap.vm._kjk
    static readonly field_3673: number = 10;

    // 854 obf: bootstrap.vm._exx
    static readonly field_3564: number = 20;

    // 854 obf: bootstrap.vm._exv
    static readonly field_3563: number = 21;

    // 854 obf: bootstrap.vm._kjm
    static readonly field_3674: number = 30;

    // 854 obf: bootstrap.vm._kjo
    static readonly field_3675: number = 31;

    // 854 obf: bootstrap.vm._kjq
    static readonly field_3676: number = 32;

    // 854 obf: bootstrap.vm._kjr
    static readonly field_3677: number = 33;

    // 854 obf: bootstrap.vm._kjs
    static readonly field_3678: number = 34;

    // 854 obf: bootstrap.vm._kju
    static readonly field_3679: number = 38;

    // 854 obf: bootstrap.vm._exy
    static method_3015: (arg0: number) => boolean;
}
// 854 obf: bootstrap.vm.b
const field_6296 = new Array<number>(40);
for (const var1 in CreateAccountReply) {
    field_6296[(CreateAccountReply as typeof CreateAccountReply & Record<string, number>)[var1]] = (
        CreateAccountReply as typeof CreateAccountReply & Record<string, number>
    )[var1];
}

// 854 obf: bootstrap.vm.a
const method_5030 = (arg0: number): boolean => {
    if (field_6296[arg0] === undefined) {
        return false;
    }
    return true;
};
// 854 obf: bootstrap.vm._exy
CreateAccountReply.method_3015 = method_5030;
