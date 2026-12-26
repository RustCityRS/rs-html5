import { DrawCommandType } from './DrawCommandType';

// 789 obf: f.fdh.b
// 789 obf: f.fdh
export class DrawCommandPool {
    // 789 obf: f.fdh.a
    static readonly #field_9181 = new Array<{ poolSize: number; data: unknown[]; size: number }>(DrawCommandType.DRAW_COMMAND_TYPE_COUNT);

    private constructor() {}

    // 789 obf: f.fdh._bg
    static init(arg0?: unknown): void {
        for (let var1 = 0; var1 < DrawCommandPool.#field_9181.length; var1++) {
            DrawCommandPool.#field_9181[var1] = {
                data: new Array<unknown>(),
                size: 0,
                poolSize: 0
            };
        }
    }

    // 789 obf: f.fdh._jl
    static resetPool(): void {}

    // 789 obf: f.fdh._pqe
    static method_6320(): void {
        for (let var1 = 0; var1 < DrawCommandPool.#field_9181.length; var1++) {
            DrawCommandPool.#field_9181[var1].poolSize = 0;
        }
    }

    // 789 obf: f.fdh._jn
    static clearPool(arg0: number): void {
        DrawCommandPool.#field_9181[arg0].poolSize = 0;
    }

    // 789 obf: f.fdh._jp
    static allocate(arg0: number, arg1: () => unknown): unknown {
        const var1 = DrawCommandPool.#field_9181[arg0];
        if (var1.poolSize < var1.size) {
            return var1.data[var1.poolSize++];
        }
        var1.data[var1.size++] = arg1();
        return var1.data[var1.poolSize++];
    }
}
