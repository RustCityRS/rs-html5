import { DrawCommandType } from './DrawCommandType';

// 822 obf: e.dxs.b
// 822 obf: e.dxs
export class DrawCommandPool {
    // 822 obf: e.dxs.a
    static readonly #field_7976 = new Array<{ poolSize: number; data: unknown[]; size: number }>(DrawCommandType.DRAW_COMMAND_TYPE_COUNT);

    private constructor() {}

    // 822 obf: e.dxs._bg
    static init(arg0?: unknown): void {
        for (let var1 = 0; var1 < DrawCommandPool.#field_7976.length; var1++) {
            DrawCommandPool.#field_7976[var1] = {
                data: new Array<unknown>(),
                size: 0,
                poolSize: 0
            };
        }
    }

    // 822 obf: e.dxs._jl
    static resetPool(): void {}

    // 822 obf: e.dxs._pqe
    static method_5544(): void {
        for (let var1 = 0; var1 < DrawCommandPool.#field_7976.length; var1++) {
            DrawCommandPool.#field_7976[var1].poolSize = 0;
        }
    }

    // 822 obf: e.dxs._jn
    static clearPool(arg0: number): void {
        DrawCommandPool.#field_7976[arg0].poolSize = 0;
    }

    // 822 obf: e.dxs._jp
    static allocate(arg0: number, arg1: () => unknown): unknown {
        const var1 = DrawCommandPool.#field_7976[arg0];
        if (var1.poolSize < var1.size) {
            return var1.data[var1.poolSize++];
        }
        var1.data[var1.size++] = arg1();
        return var1.data[var1.poolSize++];
    }
}
