import { DrawCommandType } from './DrawCommandType';

// 783 obf: bootstrap.hx.b
// 783 obf: bootstrap.hx
export class DrawCommandPool {
    // Candidate method: _bg = init
    // 783 obf: bootstrap.hx.a
    static readonly #field_4735 = new Array<{ field_1: number; data: unknown[]; size: number }>(DrawCommandType.field_1196);

    private constructor() {}

    // 783 obf: bootstrap.hx._bg
    static method_1(arg0?: unknown): void {
        for (let var1 = 0; var1 < DrawCommandPool.#field_4735.length; var1++) {
            DrawCommandPool.#field_4735[var1] = {
                data: new Array<unknown>(),
                size: 0,
                field_1: 0
            };
        }
    }

    // 783 obf: bootstrap.hx._jkx
    static method_329(): void {}

    // 783 obf: bootstrap.hx._uey
    static method_1002(): void {
        for (let var1 = 0; var1 < DrawCommandPool.#field_4735.length; var1++) {
            DrawCommandPool.#field_4735[var1].field_1 = 0;
        }
    }

    // 783 obf: bootstrap.hx._lyj
    static method_1003(arg0: number): void {
        DrawCommandPool.#field_4735[arg0].field_1 = 0;
    }

    // 783 obf: bootstrap.hx._lyk
    static allocate(arg0: number, arg1: () => unknown): unknown {
        const var1 = DrawCommandPool.#field_4735[arg0];
        if (var1.field_1 < var1.size) {
            return var1.data[var1.field_1++];
        }
        var1.data[var1.size++] = arg1();
        return var1.data[var1.field_1++];
    }
}
