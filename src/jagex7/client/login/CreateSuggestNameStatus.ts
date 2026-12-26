// 822 obf: bootstrap.bvx.c
// 822 obf: bootstrap.bvx
export class CreateSuggestNameStatus {
    private constructor() {}

    // 822 obf: bootstrap.bvx._fag
    static readonly field_1573: number = -2;

    // 822 obf: bootstrap.bvx._fah
    static readonly field_2918: number = -3;

    // 822 obf: bootstrap.bvx._faj
    static readonly field_2372: number = 2;

    // 822 obf: bootstrap.bvx._fal
    static readonly field_2919: number = 3;

    // 822 obf: bootstrap.bvx._qfd
    static readonly field_2920: number = 4;

    // 822 obf: bootstrap.bvx._fat
    static method_2404: (arg0: number) => boolean;
}
// 822 obf: bootstrap.bvx.b
const field_5853 = new Array<number>(10);
for (const var1 in CreateSuggestNameStatus) {
    field_5853[(CreateSuggestNameStatus as typeof CreateSuggestNameStatus & Record<string, number>)[var1]] = (
        CreateSuggestNameStatus as typeof CreateSuggestNameStatus & Record<string, number>
    )[var1];
}

// 822 obf: bootstrap.bvx.a
const method_4755 = (arg0: number): boolean => {
    if (field_5853[arg0] === undefined) {
        return false;
    }
    return true;
};
// 822 obf: bootstrap.bvx._fat
CreateSuggestNameStatus.method_2404 = method_4755;
