// 822 obf: bootstrap.mb.c
// 822 obf: bootstrap.mb
export class CreateEmailValidateReply {
    private constructor() {}

    // 822 obf: bootstrap.mb._fag
    static readonly field_1573: number = -2;

    // 822 obf: bootstrap.mb._fah
    static readonly field_2918: number = -3;

    // 822 obf: bootstrap.mb._faj
    static readonly field_2372: number = 2;

    // 822 obf: bootstrap.mb._fal
    static readonly field_2919: number = 3;

    // 822 obf: bootstrap.mb._fan
    static readonly field_3016: number = 21;

    // 822 obf: bootstrap.mb._fap
    static readonly field_3015: number = 20;

    // 822 obf: bootstrap.mb._fat
    static method_2404: (arg0: number) => boolean;
}
// 822 obf: bootstrap.mb.b
const field_6052 = new Array<number>(10);
for (const var1 in CreateEmailValidateReply) {
    field_6052[(CreateEmailValidateReply as typeof CreateEmailValidateReply & Record<string, number>)[var1]] = (
        CreateEmailValidateReply as typeof CreateEmailValidateReply & Record<string, number>
    )[var1];
}

// 822 obf: bootstrap.mb.a
const method_4826 = (arg0: number): boolean => {
    if (field_6052[arg0] === undefined) {
        return false;
    }
    return true;
};
// 822 obf: bootstrap.mb._fat
CreateEmailValidateReply.method_2404 = method_4826;
