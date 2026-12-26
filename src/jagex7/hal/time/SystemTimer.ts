// 855 obf: bootstrap.bvx.b
// 855 obf: bootstrap.bvx
export class SystemTimer {
    // 855 obf: bootstrap.bvx.a
    static readonly #field_5795 = false;

    // 855 obf: bootstrap.bvx.c
    static #field_5796: number;

    private constructor() {}

    // 855 obf: bootstrap.bvx._ngz
    static method_2418(): number {
        const var1 = Date.now();
        if (var1 < SystemTimer.#field_5796) {
        }
        SystemTimer.#field_5796 = var1;
        return var1;
    }
}
