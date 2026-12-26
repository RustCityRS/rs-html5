// 854 obf: bootstrap.bey.b
// 854 obf: bootstrap.bey
export class SystemTimer {
    // 854 obf: bootstrap.bey.a
    static readonly #field_5788 = false;

    // 854 obf: bootstrap.bey.c
    static #field_5789: number;

    private constructor() {}

    // 854 obf: bootstrap.bey._ngz
    static method_2155(): number {
        const var1 = Date.now();
        if (var1 < SystemTimer.#field_5789) {
        }
        SystemTimer.#field_5789 = var1;
        return var1;
    }
}
