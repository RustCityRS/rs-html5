// 783 obf: bootstrap.bmf.c
// 783 obf: bootstrap.bmf
export class DeferredActionQueue {
    // 783 obf: bootstrap.bmf.e
    static readonly #field_5622 = new Array<unknown>();

    // 783 obf: bootstrap.bmf.b
    static #method_4565(arg0: unknown): void {
        DeferredActionQueue.#field_5622.push(arg0);
        if (DeferredActionQueue.#field_5622.length > 10) {
            DeferredActionQueue.#field_5622.shift();
        }
    }

    private constructor() {}

    // 783 obf: bootstrap.bmf._gcw
    static method_2594(arg0: unknown): void {
        DeferredActionQueue.#method_4565(arg0);
    }

    // 783 obf: bootstrap.bmf._pf
    static method_46(): void {
        while (DeferredActionQueue.#field_5622.length > 0) {
            const var1 = DeferredActionQueue.#field_5622.shift();
            (var1 as { method_2595: () => void }).method_2595();
        }
    }
}
