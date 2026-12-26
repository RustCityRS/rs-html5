// 854 obf: bootstrap.bri.c
// 854 obf: bootstrap.bri
export class CreateConnectReply {
    private constructor() {}

    // 854 obf: bootstrap.bri._xha
    static readonly field_3525: number = -1;

    // 854 obf: bootstrap.bri._exp
    static readonly field_648: number = -2;

    // 854 obf: bootstrap.bri._exr
    static readonly field_3439: number = -3;

    // 854 obf: bootstrap.bri._xhb
    static readonly field_3526: number = -4;

    // 854 obf: bootstrap.bri._lum
    static readonly field_3527: number = -5;

    // 854 obf: bootstrap.bri._exs
    static readonly field_2027: number = 2;

    // 854 obf: bootstrap.bri._exu
    static readonly field_3440: number = 3;

    // 854 obf: bootstrap.bri._xhd
    static readonly field_3528: number = 7;

    // 854 obf: bootstrap.bri._kji
    static readonly field_3529: number = 9;

    // 854 obf: bootstrap.bri._xhf
    static readonly field_3530: number = 37;

    // 854 obf: bootstrap.bri._exy
    static method_3015: (arg0: number) => boolean;
}
// 854 obf: bootstrap.bri.b
const field_6221 = new Array<number>(40);
for (const var1 in CreateConnectReply) {
    field_6221[(CreateConnectReply as typeof CreateConnectReply & Record<string, number>)[var1]] = (
        CreateConnectReply as typeof CreateConnectReply & Record<string, number>
    )[var1];
}

// 854 obf: bootstrap.bri.a
const method_4995 = (arg0: number): boolean => {
    if (field_6221[arg0] === undefined) {
        return false;
    }
    return true;
};
// 854 obf: bootstrap.bri._exy
CreateConnectReply.method_3015 = method_4995;
