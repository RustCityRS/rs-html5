// 855 obf: bootstrap.bbl.c
// 855 obf: bootstrap.bbl
export class DeferredActionQueue {
    // 855 obf: bootstrap.bbl.e
    static readonly #field_6230 = new Array<unknown>();

    // 855 obf: bootstrap.bbl.b
    static #method_4917(arg0: unknown): void {
        DeferredActionQueue.#field_6230.push(arg0);
        if (DeferredActionQueue.#field_6230.length > 10) {
            DeferredActionQueue.#field_6230.shift();
        }
    }

    private constructor() {}

    // 855 obf: bootstrap.bbl._giu
    static method_3545(arg0: unknown): void {
        DeferredActionQueue.#method_4917(arg0);
    }

    // 855 obf: bootstrap.bbl._pn
    static service(): void {
        while (DeferredActionQueue.#field_6230.length > 0) {
            const var1 = DeferredActionQueue.#field_6230.shift();
            (var1 as { method_3546: () => void }).method_3546();
        }
    }
}
