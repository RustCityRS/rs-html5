import { DrawCommandType } from './DrawCommandType';

// 780 obf: bootstrap.bqd.b
// 780 obf: bootstrap.bqd
export class DrawCommandPool {
    // Candidate method: _bi = init
    // 780 obf: bootstrap.bqd.a
    static readonly #field_4601 = new Array<{ field_6: number; data: unknown[]; size: number }>(DrawCommandType.field_829);

    private constructor() {}

    // 780 obf: bootstrap.bqd._bi
    static method_7(arg0?: unknown): void {
        for (let var1 = 0; var1 < DrawCommandPool.#field_4601.length; var1++) {
            DrawCommandPool.#field_4601[var1] = {
                data: new Array<unknown>(),
                size: 0,
                field_6: 0
            };
        }
    }

    // 780 obf: bootstrap.bqd._jkr
    static method_258(): void {}

    // 780 obf: bootstrap.bqd._udv
    static method_588(): void {
        for (let var1 = 0; var1 < DrawCommandPool.#field_4601.length; var1++) {
            DrawCommandPool.#field_4601[var1].field_6 = 0;
        }
    }

    // 780 obf: bootstrap.bqd._lzb
    static method_259(arg0: number): void {
        DrawCommandPool.#field_4601[arg0].field_6 = 0;
    }

    // 780 obf: bootstrap.bqd._lzd
    static allocate(arg0: number, arg1: () => unknown): unknown {
        const var1 = DrawCommandPool.#field_4601[arg0];
        if (var1.field_6 < var1.size) {
            return var1.data[var1.field_6++];
        }
        var1.data[var1.size++] = arg1();
        return var1.data[var1.field_6++];
    }
}
