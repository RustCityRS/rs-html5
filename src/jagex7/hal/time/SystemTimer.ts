// 780 obf: bootstrap.bsp.b
// 780 obf: bootstrap.bsp
export class SystemTimer {
    // 780 obf: bootstrap.bsp.a
    static readonly #field_5112 = false;

    // 780 obf: bootstrap.bsp.c
    static #field_5113: number;

    private constructor() {}

    // 780 obf: bootstrap.bsp._mni
    static method_1552(): number {
        const var1 = Date.now();
        if (var1 < SystemTimer.#field_5113) {
        }
        SystemTimer.#field_5113 = var1;
        return var1;
    }
}
