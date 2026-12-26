// 822 obf: bootstrap.biz.c
// 822 obf: bootstrap.biz
export class CreateConnectReply {
    private constructor() {}

    // 822 obf: bootstrap.biz._wsb
    static readonly field_4063: number = -1;

    // 822 obf: bootstrap.biz._fag
    static readonly field_1573: number = -2;

    // 822 obf: bootstrap.biz._fah
    static readonly field_2918: number = -3;

    // 822 obf: bootstrap.biz._wsd
    static readonly field_4064: number = -4;

    // 822 obf: bootstrap.biz._lpf
    static readonly field_4065: number = -5;

    // 822 obf: bootstrap.biz._faj
    static readonly field_2372: number = 2;

    // 822 obf: bootstrap.biz._fal
    static readonly field_2919: number = 3;

    // 822 obf: bootstrap.biz._wsf
    static readonly field_4066: number = 7;

    // 822 obf: bootstrap.biz._kfv
    static readonly field_3013: number = 9;

    // 822 obf: bootstrap.biz._wsh
    static readonly field_4067: number = 37;

    // 822 obf: bootstrap.biz._fat
    static method_2404: (arg0: number) => boolean;
}
// 822 obf: bootstrap.biz.b
const field_6626 = new Array<number>(40);
for (const var1 in CreateConnectReply) {
    field_6626[(CreateConnectReply as typeof CreateConnectReply & Record<string, number>)[var1]] = (
        CreateConnectReply as typeof CreateConnectReply & Record<string, number>
    )[var1];
}

// 822 obf: bootstrap.biz.a
const method_5064 = (arg0: number): boolean => {
    if (field_6626[arg0] === undefined) {
        return false;
    }
    return true;
};
// 822 obf: bootstrap.biz._fat
CreateConnectReply.method_2404 = method_5064;
