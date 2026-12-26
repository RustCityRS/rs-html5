// 822 obf: bootstrap.bak.d
// 822 obf: bootstrap.bak
export class DeferredActionQueue {
    // 822 obf: bootstrap.bak.e
    static readonly #field_5994 = new Array<unknown>();

    // 822 obf: bootstrap.bak.c
    static #method_4810(arg0: unknown): void {
        DeferredActionQueue.#field_5994.push(arg0);
        if (DeferredActionQueue.#field_5994.length > 10) {
            DeferredActionQueue.#field_5994.shift();
        }
    }

    private constructor() {}

    // 822 obf: bootstrap.bak._gka
    static method_3009(arg0: unknown): void {
        DeferredActionQueue.#method_4810(arg0);
    }

    // 822 obf: bootstrap.bak._pj
    static service(): void {
        while (DeferredActionQueue.#field_5994.length > 0) {
            const var1 = DeferredActionQueue.#field_5994.shift();
            (var1 as { method_3010: () => void }).method_3010();
        }
    }
}
