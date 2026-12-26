// 822 obf: bootstrap.hg.b
// 822 obf: bootstrap.hg
export class SystemTimer {
    // 822 obf: bootstrap.hg.a
    static readonly #field_5726 = false;

    // 822 obf: bootstrap.hg.c
    static #field_5727: number;

    private constructor() {}

    // 822 obf: bootstrap.hg._nbg
    static method_2157(): number {
        const var1 = Date.now();
        if (var1 < SystemTimer.#field_5727) {
        }
        SystemTimer.#field_5727 = var1;
        return var1;
    }
}
