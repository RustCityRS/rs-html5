import { DrawCommandType } from './DrawCommandType';

// 822 obf: bootstrap.bzk.b
// 822 obf: bootstrap.bzk
export class DrawCommandPool {
    // Candidate method: _bg = init
    // 822 obf: bootstrap.bzk.a
    static readonly #field_4501 = new Array<{ field_1: number; data: unknown[]; size: number }>(DrawCommandType.field_446);

    private constructor() {}

    // 822 obf: bootstrap.bzk._bg
    static method_1(arg0?: unknown): void {
        for (let var1 = 0; var1 < DrawCommandPool.#field_4501.length; var1++) {
            DrawCommandPool.#field_4501[var1] = {
                data: new Array<unknown>(),
                size: 0,
                field_1: 0
            };
        }
    }

    // 822 obf: bootstrap.bzk._jrx
    static resetPool(): void {}

    // 822 obf: bootstrap.bzk._vgh
    static method_296(): void {
        for (let var1 = 0; var1 < DrawCommandPool.#field_4501.length; var1++) {
            DrawCommandPool.#field_4501[var1].field_1 = 0;
        }
    }

    // 822 obf: bootstrap.bzk._mil
    static method_297(arg0: number): void {
        DrawCommandPool.#field_4501[arg0].field_1 = 0;
    }

    // 822 obf: bootstrap.bzk._mio
    static allocate(arg0: number, arg1: () => unknown): unknown {
        const var1 = DrawCommandPool.#field_4501[arg0];
        if (var1.field_1 < var1.size) {
            return var1.data[var1.field_1++];
        }
        var1.data[var1.size++] = arg1();
        return var1.data[var1.field_1++];
    }
}
