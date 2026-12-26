// 831 obf: bootstrap.bjv.b
// 831 obf: bootstrap.bjv
export class SystemTimer {
    // 831 obf: bootstrap.bjv.a
    static readonly #field_6192 = false;

    // 831 obf: bootstrap.bjv.c
    static #field_6193: number;

    private constructor() {}

    // 831 obf: bootstrap.bjv._nia
    static method_3083(): number {
        const var1 = Date.now();
        if (var1 < SystemTimer.#field_6193) {
        }
        SystemTimer.#field_6193 = var1;
        return var1;
    }
}
