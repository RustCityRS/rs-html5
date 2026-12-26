import { DrawCommandType } from './DrawCommandType';

// 855 obf: bootstrap.bgd.b
// 855 obf: bootstrap.bgd
export class DrawCommandPool {
    // Candidate method: _bg = init
    // 855 obf: bootstrap.bgd.a
    static readonly #field_4657 = new Array<{ field_1: number; data: unknown[]; size: number }>(DrawCommandType.field_819);

    private constructor() {}

    // 855 obf: bootstrap.bgd._bg
    static method_1(arg0?: unknown): void {
        for (let var1 = 0; var1 < DrawCommandPool.#field_4657.length; var1++) {
            DrawCommandPool.#field_4657[var1] = {
                data: new Array<unknown>(),
                size: 0,
                field_1: 0
            };
        }
    }

    // 855 obf: bootstrap.bgd._jvq
    static resetPool(): void {}

    // 855 obf: bootstrap.bgd._vsu
    static method_553(): void {
        for (let var1 = 0; var1 < DrawCommandPool.#field_4657.length; var1++) {
            DrawCommandPool.#field_4657[var1].field_1 = 0;
        }
    }

    // 855 obf: bootstrap.bgd._mnk
    static method_554(arg0: number): void {
        DrawCommandPool.#field_4657[arg0].field_1 = 0;
    }

    // 855 obf: bootstrap.bgd._mnm
    static allocate(arg0: number, arg1: () => unknown): unknown {
        const var1 = DrawCommandPool.#field_4657[arg0];
        if (var1.field_1 < var1.size) {
            return var1.data[var1.field_1++];
        }
        var1.data[var1.size++] = arg1();
        return var1.data[var1.field_1++];
    }
}
