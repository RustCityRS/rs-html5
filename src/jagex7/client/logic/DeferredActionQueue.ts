// 780 obf: bootstrap.bkm.c
// 780 obf: bootstrap.bkm
export class DeferredActionQueue {
    // 780 obf: bootstrap.bkm.e
    static readonly #field_5686 = new Array<unknown>();

    // 780 obf: bootstrap.bkm.b
    static #method_4572(arg0: unknown): void {
        DeferredActionQueue.#field_5686.push(arg0);
        if (DeferredActionQueue.#field_5686.length > 10) {
            DeferredActionQueue.#field_5686.shift();
        }
    }

    private constructor() {}

    // 780 obf: bootstrap.bkm._gcw
    static method_2790(arg0: unknown): void {
        DeferredActionQueue.#method_4572(arg0);
    }

    // 780 obf: bootstrap.bkm._oy
    static method_452(): void {
        while (DeferredActionQueue.#field_5686.length > 0) {
            const var1 = DeferredActionQueue.#field_5686.shift();
            (var1 as { method_2791: () => void }).method_2791();
        }
    }
}
