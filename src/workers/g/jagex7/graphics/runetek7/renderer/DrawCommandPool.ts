import { DrawCommandType } from './DrawCommandType';

// 858 obf: g.fdh.b
// 858 obf: g.fdh
export class DrawCommandPool {
    // 858 obf: g.fdh.a
    static readonly #field_7667 = new Array<{ poolSize: number; data: unknown[]; size: number }>(DrawCommandType.DRAW_COMMAND_TYPE_COUNT);

    private constructor() {}

    // 858 obf: g.fdh._bg
    static init(arg0?: unknown): void {
        for (let var1 = 0; var1 < DrawCommandPool.#field_7667.length; var1++) {
            DrawCommandPool.#field_7667[var1] = {
                data: new Array<unknown>(),
                size: 0,
                poolSize: 0
            };
        }
    }

    // 858 obf: g.fdh._jl
    static resetPool(): void {}

    // 858 obf: g.fdh._pqe
    static method_5276(): void {
        for (let var1 = 0; var1 < DrawCommandPool.#field_7667.length; var1++) {
            DrawCommandPool.#field_7667[var1].poolSize = 0;
        }
    }

    // 858 obf: g.fdh._jn
    static clearPool(arg0: number): void {
        DrawCommandPool.#field_7667[arg0].poolSize = 0;
    }

    // 858 obf: g.fdh._jp
    static allocate(arg0: number, arg1: () => unknown): unknown {
        const var1 = DrawCommandPool.#field_7667[arg0];
        if (var1.poolSize < var1.size) {
            return var1.data[var1.poolSize++];
        }
        var1.data[var1.size++] = arg1();
        return var1.data[var1.poolSize++];
    }
}
