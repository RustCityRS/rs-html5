// 854 obf: bootstrap.bot.c
// 854 obf: bootstrap.bot
export class DeferredActionQueue {
    // 854 obf: bootstrap.bot.e
    static readonly #field_6138 = new Array<unknown>();

    // 854 obf: bootstrap.bot.b
    static #method_4841(arg0: unknown): void {
        DeferredActionQueue.#field_6138.push(arg0);
        if (DeferredActionQueue.#field_6138.length > 10) {
            DeferredActionQueue.#field_6138.shift();
        }
    }

    private constructor() {}

    // 854 obf: bootstrap.bot._gix
    static method_2973(arg0: unknown): void {
        DeferredActionQueue.#method_4841(arg0);
    }

    // 854 obf: bootstrap.bot._pu
    static service(): void {
        while (DeferredActionQueue.#field_6138.length > 0) {
            const var1 = DeferredActionQueue.#field_6138.shift();
            (var1 as { method_2974: () => void }).method_2974();
        }
    }
}
