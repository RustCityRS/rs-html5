import { DrawCommandType } from './DrawCommandType';

// 783 obf: g.fdh.b
// 783 obf: g.fdh
export class DrawCommandPool {
    // 783 obf: g.fdh.a
    static readonly #field_9070 = new Array<{ poolSize: number; data: unknown[]; size: number }>(DrawCommandType.DRAW_COMMAND_TYPE_COUNT);

    private constructor() {}

    // 783 obf: g.fdh._bg
    static init(arg0?: unknown): void {
        for (let var1 = 0; var1 < DrawCommandPool.#field_9070.length; var1++) {
            DrawCommandPool.#field_9070[var1] = {
                data: new Array<unknown>(),
                size: 0,
                poolSize: 0
            };
        }
    }

    // 783 obf: g.fdh._jl
    static resetPool(): void {}

    // 783 obf: g.fdh._pqe
    static method_6236(): void {
        for (let var1 = 0; var1 < DrawCommandPool.#field_9070.length; var1++) {
            DrawCommandPool.#field_9070[var1].poolSize = 0;
        }
    }

    // 783 obf: g.fdh._jn
    static clearPool(arg0: number): void {
        DrawCommandPool.#field_9070[arg0].poolSize = 0;
    }

    // 783 obf: g.fdh._jp
    static allocate(arg0: number, arg1: () => unknown): unknown {
        const var1 = DrawCommandPool.#field_9070[arg0];
        if (var1.poolSize < var1.size) {
            return var1.data[var1.poolSize++];
        }
        var1.data[var1.size++] = arg1();
        return var1.data[var1.poolSize++];
    }
}
