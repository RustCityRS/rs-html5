import { DrawCommandType } from './DrawCommandType';

// 854 obf: f.dxs.b
// 854 obf: f.dxs
export class DrawCommandPool {
    // 854 obf: f.dxs.a
    static readonly #field_7956 = new Array<{ poolSize: number; data: unknown[]; size: number }>(DrawCommandType.DRAW_COMMAND_TYPE_COUNT);

    private constructor() {}

    // 854 obf: f.dxs._bg
    static init(arg0?: unknown): void {
        for (let var1 = 0; var1 < DrawCommandPool.#field_7956.length; var1++) {
            DrawCommandPool.#field_7956[var1] = {
                data: new Array<unknown>(),
                size: 0,
                poolSize: 0
            };
        }
    }

    // 854 obf: f.dxs._jl
    static resetPool(): void {}

    // 854 obf: f.dxs._pqe
    static method_5531(): void {
        for (let var1 = 0; var1 < DrawCommandPool.#field_7956.length; var1++) {
            DrawCommandPool.#field_7956[var1].poolSize = 0;
        }
    }

    // 854 obf: f.dxs._jn
    static clearPool(arg0: number): void {
        DrawCommandPool.#field_7956[arg0].poolSize = 0;
    }

    // 854 obf: f.dxs._jp
    static allocate(arg0: number, arg1: () => unknown): unknown {
        const var1 = DrawCommandPool.#field_7956[arg0];
        if (var1.poolSize < var1.size) {
            return var1.data[var1.poolSize++];
        }
        var1.data[var1.size++] = arg1();
        return var1.data[var1.poolSize++];
    }
}
