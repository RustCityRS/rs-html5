import { DrawCommandType } from './DrawCommandType';

// 858 obf: bootstrap.bra.b
// 858 obf: bootstrap.bra
export class DrawCommandPool {
    // Candidate method: _bf = init
    // 858 obf: bootstrap.bra.a
    static readonly #field_2925 = new Array<{ poolSize: number; data: unknown[]; size: number }>(DrawCommandType.DRAW_COMMAND_TYPE_COUNT);

    private constructor() {}

    // 858 obf: bootstrap.bra._bf
    static method_7(arg0?: unknown): void {
        for (let var1 = 0; var1 < DrawCommandPool.#field_2925.length; var1++) {
            DrawCommandPool.#field_2925[var1] = {
                data: new Array<unknown>(),
                size: 0,
                poolSize: 0
            };
        }
    }

    // 858 obf: bootstrap.bra._jvz
    static resetPool(): void {}

    // 858 obf: bootstrap.bra._vrx
    static method_415(): void {
        for (let var1 = 0; var1 < DrawCommandPool.#field_2925.length; var1++) {
            DrawCommandPool.#field_2925[var1].poolSize = 0;
        }
    }

    // 858 obf: bootstrap.bra._mna
    static clearPool(arg0: number): void {
        DrawCommandPool.#field_2925[arg0].poolSize = 0;
    }

    // 858 obf: bootstrap.bra._mnb
    static allocate(arg0: number, arg1: () => unknown): unknown {
        const var1 = DrawCommandPool.#field_2925[arg0];
        if (var1.poolSize < var1.size) {
            return var1.data[var1.poolSize++];
        }
        var1.data[var1.size++] = arg1();
        return var1.data[var1.poolSize++];
    }
}
