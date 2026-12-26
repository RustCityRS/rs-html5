// 858 obf: bootstrap.bgu.b
// 858 obf: bootstrap.bgu
export class SystemTimer {
    // 858 obf: bootstrap.bgu.a
    static readonly #field_4037 = false;

    // 858 obf: bootstrap.bgu.c
    static #field_4038: number;

    private constructor() {}

    // 858 obf: bootstrap.bgu._ngh
    static method_1639(): number {
        const var1 = Date.now();
        if (var1 < SystemTimer.#field_4038) {
        }
        SystemTimer.#field_4038 = var1;
        return var1;
    }
}
