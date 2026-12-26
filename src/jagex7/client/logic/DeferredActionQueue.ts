// 789 obf: bootstrap.bqb.d
// 789 obf: bootstrap.bqb
export class DeferredActionQueue {
    // 789 obf: bootstrap.bqb.e
    static readonly #field_5822 = new Array<unknown>();

    // 789 obf: bootstrap.bqb.c
    static #method_4655(arg0: unknown): void {
        DeferredActionQueue.#field_5822.push(arg0);
        if (DeferredActionQueue.#field_5822.length > 10) {
            DeferredActionQueue.#field_5822.shift();
        }
    }

    private constructor() {}

    // 789 obf: bootstrap.bqb._ggb
    static method_2747(arg0: unknown): void {
        DeferredActionQueue.#method_4655(arg0);
    }

    // 789 obf: bootstrap.bqb._ph
    static method_138(): void {
        while (DeferredActionQueue.#field_5822.length > 0) {
            const var1 = DeferredActionQueue.#field_5822.shift();
            (var1 as { method_2748: () => void }).method_2748();
        }
    }
}
