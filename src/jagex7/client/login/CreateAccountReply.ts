// 822 obf: bootstrap.bmi.c
// 822 obf: bootstrap.bmi
export class CreateAccountReply {
    private constructor() {}

    // 822 obf: bootstrap.bmi._fag
    static readonly field_1573: number = -2;

    // 822 obf: bootstrap.bmi._fah
    static readonly field_2918: number = -3;

    // 822 obf: bootstrap.bmi._faj
    static readonly field_2372: number = 2;

    // 822 obf: bootstrap.bmi._fal
    static readonly field_2919: number = 3;

    // 822 obf: bootstrap.bmi._kfo
    static readonly field_2755: number = 4;

    // 822 obf: bootstrap.bmi._kfq
    static readonly field_3009: number = 5;

    // 822 obf: bootstrap.bmi._kfs
    static readonly field_3010: number = 6;

    // 822 obf: bootstrap.bmi._kft
    static readonly field_3011: number = 7;

    // 822 obf: bootstrap.bmi._kfu
    static readonly field_3012: number = 8;

    // 822 obf: bootstrap.bmi._kfv
    static readonly field_3013: number = 9;

    // 822 obf: bootstrap.bmi._kfx
    static readonly field_3014: number = 10;

    // 822 obf: bootstrap.bmi._fap
    static readonly field_3015: number = 20;

    // 822 obf: bootstrap.bmi._fan
    static readonly field_3016: number = 21;

    // 822 obf: bootstrap.bmi._kfy
    static readonly field_3017: number = 30;

    // 822 obf: bootstrap.bmi._kfz
    static readonly field_3018: number = 31;

    // 822 obf: bootstrap.bmi._kgb
    static readonly field_3019: number = 32;

    // 822 obf: bootstrap.bmi._kgc
    static readonly field_3020: number = 33;

    // 822 obf: bootstrap.bmi._kgd
    static readonly field_3021: number = 34;

    // 822 obf: bootstrap.bmi._kgf
    static readonly field_3022: number = 38;

    // 822 obf: bootstrap.bmi._fat
    static method_2404: (arg0: number) => boolean;
}
// 822 obf: bootstrap.bmi.b
const field_5880 = new Array<number>(40);
for (const var1 in CreateAccountReply) {
    field_5880[(CreateAccountReply as typeof CreateAccountReply & Record<string, number>)[var1]] = (
        CreateAccountReply as typeof CreateAccountReply & Record<string, number>
    )[var1];
}

// 822 obf: bootstrap.bmi.a
const method_4767 = (arg0: number): boolean => {
    if (field_5880[arg0] === undefined) {
        return false;
    }
    return true;
};
// 822 obf: bootstrap.bmi._fat
CreateAccountReply.method_2404 = method_4767;
