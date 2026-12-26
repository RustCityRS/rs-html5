// 822 obf: bootstrap.bys.c
// 822 obf: bootstrap.bys
export class CreateNameValidateReply {
    private constructor() {}

    // 822 obf: bootstrap.bys._fag
    static readonly field_1573: number = -2;

    // 822 obf: bootstrap.bys._fah
    static readonly field_2918: number = -3;

    // 822 obf: bootstrap.bys._faj
    static readonly field_2372: number = 2;

    // 822 obf: bootstrap.bys._fal
    static readonly field_2919: number = 3;

    // 822 obf: bootstrap.bys._ecf
    static readonly field_2383: number = 4;

    // 822 obf: bootstrap.bys._mie
    static readonly field_3411: number = 5;

    // 822 obf: bootstrap.bys._mif
    static readonly field_3412: number = 6;

    // 822 obf: bootstrap.bys._mih
    static readonly field_3413: number = 7;

    // 822 obf: bootstrap.bys._mij
    static readonly field_3414: number = 8;

    // 822 obf: bootstrap.bys._fat
    static method_2404: (arg0: number) => boolean;
}
// 822 obf: bootstrap.bys.b
const field_6050 = new Array<number>(20);
for (const var1 in CreateNameValidateReply) {
    field_6050[(CreateNameValidateReply as typeof CreateNameValidateReply & Record<string, number>)[var1]] = (
        CreateNameValidateReply as typeof CreateNameValidateReply & Record<string, number>
    )[var1];
}

// 822 obf: bootstrap.bys.a
const method_4825 = (arg0: number): boolean => {
    if (field_6050[arg0] === undefined) {
        return false;
    }
    return true;
};
// 822 obf: bootstrap.bys._fat
CreateNameValidateReply.method_2404 = method_4825;
