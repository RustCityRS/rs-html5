// 783 obf: bootstrap.blk.b
// 783 obf: bootstrap.blk
export class SystemTimer {
    // 783 obf: bootstrap.blk.a
    static readonly #field_5373 = false;

    // 783 obf: bootstrap.blk.c
    static #field_5374: number;

    private constructor() {}

    // 783 obf: bootstrap.blk._mmt
    static method_1949(): number {
        const var1 = Date.now();
        if (var1 < SystemTimer.#field_5374) {
        }
        SystemTimer.#field_5374 = var1;
        return var1;
    }
}
