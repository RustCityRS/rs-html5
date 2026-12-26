import { DrawCommandType } from './DrawCommandType';

// 789 obf: bootstrap.jn.b
// 789 obf: bootstrap.jn
export class DrawCommandPool {
    // Candidate method: _bi = init
    // 789 obf: bootstrap.jn.a
    static readonly #field_4595 = new Array<{ field_63: number; data: unknown[]; size: number }>(DrawCommandType.field_727);

    private constructor() {}

    // 789 obf: bootstrap.jn._bi
    static method_27(arg0?: unknown): void {
        for (let var1 = 0; var1 < DrawCommandPool.#field_4595.length; var1++) {
            DrawCommandPool.#field_4595[var1] = {
                data: new Array<unknown>(),
                size: 0,
                field_63: 0
            };
        }
    }

    // 789 obf: bootstrap.jn._jnd
    static resetPool(): void {}

    // 789 obf: bootstrap.jn._uqu
    static method_577(): void {
        for (let var1 = 0; var1 < DrawCommandPool.#field_4595.length; var1++) {
            DrawCommandPool.#field_4595[var1].field_63 = 0;
        }
    }

    // 789 obf: bootstrap.jn._mdi
    static method_578(arg0: number): void {
        DrawCommandPool.#field_4595[arg0].field_63 = 0;
    }

    // 789 obf: bootstrap.jn._mdk
    static allocate(arg0: number, arg1: () => unknown): unknown {
        const var1 = DrawCommandPool.#field_4595[arg0];
        if (var1.field_63 < var1.size) {
            return var1.data[var1.field_63++];
        }
        var1.data[var1.size++] = arg1();
        return var1.data[var1.field_63++];
    }
}
