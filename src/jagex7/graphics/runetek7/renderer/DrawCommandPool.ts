import { DrawCommandType } from './DrawCommandType';

// 831 obf: bootstrap.bru.b
// 831 obf: bootstrap.bru
export class DrawCommandPool {
    // Candidate method: _bg = init
    // 831 obf: bootstrap.bru.a
    static readonly #field_4689 = new Array<{ field_58: number; data: unknown[]; size: number }>(DrawCommandType.field_1056);

    private constructor() {}

    // 831 obf: bootstrap.bru._bg
    static method_21(arg0?: unknown): void {
        for (let var1 = 0; var1 < DrawCommandPool.#field_4689.length; var1++) {
            DrawCommandPool.#field_4689[var1] = {
                data: new Array<unknown>(),
                size: 0,
                field_58: 0
            };
        }
    }

    // 831 obf: bootstrap.bru._jxq
    static resetPool(): void {}

    // 831 obf: bootstrap.bru._vqn
    static method_457(): void {
        for (let var1 = 0; var1 < DrawCommandPool.#field_4689.length; var1++) {
            DrawCommandPool.#field_4689[var1].field_58 = 0;
        }
    }

    // 831 obf: bootstrap.bru._mok
    static method_458(arg0: number): void {
        DrawCommandPool.#field_4689[arg0].field_58 = 0;
    }

    // 831 obf: bootstrap.bru._mom
    static allocate(arg0: number, arg1: () => unknown): unknown {
        const var1 = DrawCommandPool.#field_4689[arg0];
        if (var1.field_58 < var1.size) {
            return var1.data[var1.field_58++];
        }
        var1.data[var1.size++] = arg1();
        return var1.data[var1.field_58++];
    }
}
