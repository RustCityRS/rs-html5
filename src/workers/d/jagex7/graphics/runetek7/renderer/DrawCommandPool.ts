import { DrawCommandType } from './DrawCommandType';

// 831 obf: d.dxs.b
// 831 obf: d.dxs
export class DrawCommandPool {
    // 831 obf: d.dxs.a
    static readonly #field_8020 = new Array<{ poolSize: number; data: unknown[]; size: number }>(DrawCommandType.DRAW_COMMAND_TYPE_COUNT);

    private constructor() {}

    // 831 obf: d.dxs._bg
    static init(arg0?: unknown): void {
        for (let var1 = 0; var1 < DrawCommandPool.#field_8020.length; var1++) {
            DrawCommandPool.#field_8020[var1] = {
                data: new Array<unknown>(),
                size: 0,
                poolSize: 0
            };
        }
    }

    // 831 obf: d.dxs._jl
    static resetPool(): void {}

    // 831 obf: d.dxs._pqe
    static method_5521(): void {
        for (let var1 = 0; var1 < DrawCommandPool.#field_8020.length; var1++) {
            DrawCommandPool.#field_8020[var1].poolSize = 0;
        }
    }

    // 831 obf: d.dxs._jn
    static clearPool(arg0: number): void {
        DrawCommandPool.#field_8020[arg0].poolSize = 0;
    }

    // 831 obf: d.dxs._jp
    static allocate(arg0: number, arg1: () => unknown): unknown {
        const var1 = DrawCommandPool.#field_8020[arg0];
        if (var1.poolSize < var1.size) {
            return var1.data[var1.poolSize++];
        }
        var1.data[var1.size++] = arg1();
        return var1.data[var1.poolSize++];
    }
}
