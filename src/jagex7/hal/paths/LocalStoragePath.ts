// 822 obf: bootstrap.bzb.b
// 822 obf: bootstrap.bzb
export class LocalStoragePath {
    // 822 obf: bootstrap.bzb.a
    static #field_4450: string;

    private constructor() {}

    // 822 obf: bootstrap.bzb._uik
    static method_262(
        arg0: {
            // 822 obf: bootstrap.id
            id: number;
        },
        arg1: string
    ): string {
        return 'jagex.' + arg0.id + '.' + arg1 + '.';
    }

    // 822 obf: bootstrap.bzb._bg
    static method_1(
        arg0: {
            // 822 obf: bootstrap.id
            id: number;
        },
        arg1: string
    ): void {
        LocalStoragePath.#field_4450 = LocalStoragePath.method_262(arg0, arg1);
    }

    // 822 obf: bootstrap.bzb._uil
    static method_263(arg0?: string): string {
        if (LocalStoragePath.#field_4450 === undefined) {
            throw new Error('1549 ');
        }
        if (arg0 === undefined) {
            return LocalStoragePath.#field_4450;
        }
        return LocalStoragePath.#field_4450 + arg0 + '.';
    }
}
