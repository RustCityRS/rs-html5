// 831 obf: bootstrap.bx.b
// 831 obf: bootstrap.bx
export class LocalStoragePath {
    // 831 obf: bootstrap.bx.a
    static #field_4412: string;

    private constructor() {}

    // 831 obf: bootstrap.bx._usr
    static method_60(
        arg0: {
            // 831 obf: bootstrap.id
            id: number;
        },
        arg1: string
    ): string {
        return 'jagex.' + arg0.id + '.' + arg1 + '.';
    }

    // 831 obf: bootstrap.bx._bg
    static method_21(
        arg0: {
            // 831 obf: bootstrap.id
            id: number;
        },
        arg1: string
    ): void {
        LocalStoragePath.#field_4412 = LocalStoragePath.method_60(arg0, arg1);
    }

    // 831 obf: bootstrap.bx._ust
    static method_61(arg0?: string): string {
        if (LocalStoragePath.#field_4412 === undefined) {
            throw new Error('811 ');
        }
        if (arg0 === undefined) {
            return LocalStoragePath.#field_4412;
        }
        return LocalStoragePath.#field_4412 + arg0 + '.';
    }
}
