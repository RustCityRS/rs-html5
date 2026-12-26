import { DrawCommandType } from './DrawCommandType';

// 855 obf: h.fdh.b
// 855 obf: h.fdh
export class DrawCommandPool {
    // 855 obf: h.fdh.a
    static readonly #field_9383 = new Array<{ poolSize: number; data: unknown[]; size: number }>(DrawCommandType.DRAW_COMMAND_TYPE_COUNT);

    private constructor() {}

    // 855 obf: h.fdh._bg
    static init(arg0?: unknown): void {
        for (let var1 = 0; var1 < DrawCommandPool.#field_9383.length; var1++) {
            DrawCommandPool.#field_9383[var1] = {
                data: new Array<unknown>(),
                size: 0,
                poolSize: 0
            };
        }
    }

    // 855 obf: h.fdh._jl
    static resetPool(): void {}

    // 855 obf: h.fdh._pqe
    static method_6464(): void {
        for (let var1 = 0; var1 < DrawCommandPool.#field_9383.length; var1++) {
            DrawCommandPool.#field_9383[var1].poolSize = 0;
        }
    }

    // 855 obf: h.fdh._jn
    static clearPool(arg0: number): void {
        DrawCommandPool.#field_9383[arg0].poolSize = 0;
    }

    // 855 obf: h.fdh._jp
    static allocate(arg0: number, arg1: () => unknown): unknown {
        const var1 = DrawCommandPool.#field_9383[arg0];
        if (var1.poolSize < var1.size) {
            return var1.data[var1.poolSize++];
        }
        var1.data[var1.size++] = arg1();
        return var1.data[var1.poolSize++];
    }
}
