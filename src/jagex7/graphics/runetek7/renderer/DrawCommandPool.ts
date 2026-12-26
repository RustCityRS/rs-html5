import { DrawCommandType } from './DrawCommandType';

// 854 obf: bootstrap.bno.b
// 854 obf: bootstrap.bno
export class DrawCommandPool {
    // Candidate method: _bg = init
    // 854 obf: bootstrap.bno.a
    static readonly #field_4684 = new Array<{ field_1: number; data: unknown[]; size: number }>(DrawCommandType.field_719);

    private constructor() {}

    // 854 obf: bootstrap.bno._bg
    static method_1(arg0?: unknown): void {
        for (let var1 = 0; var1 < DrawCommandPool.#field_4684.length; var1++) {
            DrawCommandPool.#field_4684[var1] = {
                data: new Array<unknown>(),
                size: 0,
                field_1: 0
            };
        }
    }

    // 854 obf: bootstrap.bno._jvh
    static resetPool(): void {}

    // 854 obf: bootstrap.bno._vtk
    static method_604(): void {
        for (let var1 = 0; var1 < DrawCommandPool.#field_4684.length; var1++) {
            DrawCommandPool.#field_4684[var1].field_1 = 0;
        }
    }

    // 854 obf: bootstrap.bno._mna
    static method_605(arg0: number): void {
        DrawCommandPool.#field_4684[arg0].field_1 = 0;
    }

    // 854 obf: bootstrap.bno._mnc
    static allocate(arg0: number, arg1: () => unknown): unknown {
        const var1 = DrawCommandPool.#field_4684[arg0];
        if (var1.field_1 < var1.size) {
            return var1.data[var1.field_1++];
        }
        var1.data[var1.size++] = arg1();
        return var1.data[var1.field_1++];
    }
}
