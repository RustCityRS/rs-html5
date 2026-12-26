// 858 obf: bootstrap.xr.d
// 858 obf: bootstrap.xr
export class DeferredActionQueue {
    // 858 obf: bootstrap.xr.e
    static readonly #field_5006 = new Array<unknown>();

    // 858 obf: bootstrap.xr.c
    static #method_4096(arg0: unknown): void {
        DeferredActionQueue.#field_5006.push(arg0);
        if (DeferredActionQueue.#field_5006.length > 10) {
            DeferredActionQueue.#field_5006.shift();
        }
    }

    private constructor() {}

    // 858 obf: bootstrap.xr._ghq
    static method_2794(arg0: unknown): void {
        DeferredActionQueue.#method_4096(arg0);
    }

    // 858 obf: bootstrap.xr._pk
    static service(): void {
        while (DeferredActionQueue.#field_5006.length > 0) {
            const var1 = DeferredActionQueue.#field_5006.shift();
            (var1 as { method_2795: () => void }).method_2795();
        }
    }
}
