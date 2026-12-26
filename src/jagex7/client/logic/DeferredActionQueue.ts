// 831 obf: bootstrap.bds.c
// 831 obf: bootstrap.bds
export class DeferredActionQueue {
    // 831 obf: bootstrap.bds.e
    static readonly #field_6663 = new Array<unknown>();

    // 831 obf: bootstrap.bds.b
    static #method_5068(arg0: unknown): void {
        DeferredActionQueue.#field_6663.push(arg0);
        if (DeferredActionQueue.#field_6663.length > 10) {
            DeferredActionQueue.#field_6663.shift();
        }
    }

    private constructor() {}

    // 831 obf: bootstrap.bds._gkx
    static method_3815(arg0: unknown): void {
        DeferredActionQueue.#method_5068(arg0);
    }

    // 831 obf: bootstrap.bds._pz
    static service(): void {
        while (DeferredActionQueue.#field_6663.length > 0) {
            const var1 = DeferredActionQueue.#field_6663.shift();
            (var1 as { method_3816: () => void }).method_3816();
        }
    }
}
