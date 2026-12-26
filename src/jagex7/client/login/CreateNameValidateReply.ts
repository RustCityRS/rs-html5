// 854 obf: bootstrap.bpk.c
// 854 obf: bootstrap.bpk
export class CreateNameValidateReply {
    private constructor() {}

    // 854 obf: bootstrap.bpk._exp
    static readonly field_648: number = -2;

    // 854 obf: bootstrap.bpk._exr
    static readonly field_3439: number = -3;

    // 854 obf: bootstrap.bpk._exs
    static readonly field_2027: number = 2;

    // 854 obf: bootstrap.bpk._exu
    static readonly field_3440: number = 3;

    // 854 obf: bootstrap.bpk._dzs
    static readonly field_2038: number = 4;

    // 854 obf: bootstrap.bpk._mmv
    static readonly field_3583: number = 5;

    // 854 obf: bootstrap.bpk._mmw
    static readonly field_3584: number = 6;

    // 854 obf: bootstrap.bpk._mmy
    static readonly field_3585: number = 7;

    // 854 obf: bootstrap.bpk._mmz
    static readonly field_3586: number = 8;

    // 854 obf: bootstrap.bpk._exy
    static method_3015: (arg0: number) => boolean;
}
// 854 obf: bootstrap.bpk.b
const field_6248 = new Array<number>(20);
for (const var1 in CreateNameValidateReply) {
    field_6248[(CreateNameValidateReply as typeof CreateNameValidateReply & Record<string, number>)[var1]] = (
        CreateNameValidateReply as typeof CreateNameValidateReply & Record<string, number>
    )[var1];
}

// 854 obf: bootstrap.bpk.a
const method_5013 = (arg0: number): boolean => {
    if (field_6248[arg0] === undefined) {
        return false;
    }
    return true;
};
// 854 obf: bootstrap.bpk._exy
CreateNameValidateReply.method_3015 = method_5013;
