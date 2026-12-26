// 789 obf: bootstrap.fg.b
// 789 obf: bootstrap.fg
export class SystemTimer {
    // 789 obf: bootstrap.fg.a
    static readonly #field_5993 = false;

    // 789 obf: bootstrap.fg.c
    static #field_5994: number;

    private constructor() {}

    // 789 obf: bootstrap.fg._mus
    static method_3129(): number {
        const var1 = Date.now();
        if (var1 < SystemTimer.#field_5994) {
        }
        SystemTimer.#field_5994 = var1;
        return var1;
    }
}
