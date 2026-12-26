// 822 obf: e.dto.b
// 822 obf: e.dto
export class LocalStoragePath {
    // 822 obf: e.dto.a
    static #field_7918: string;

    private constructor() {}

    // 822 obf: e.dto._npw
    static method_5487(
        arg0: {
            // 822 obf: e.id
            id: number;
        },
        arg1: string
    ): string {
        return 'jagex.' + arg0.id + '.' + arg1 + '.';
    }

    // 822 obf: e.dto._bg
    static init(
        arg0: {
            // 822 obf: e.id
            id: number;
        },
        arg1: string
    ): void {
        LocalStoragePath.#field_7918 = LocalStoragePath.method_5487(arg0, arg1);
    }

    // 822 obf: e.dto._npx
    static resolve(arg0?: string): string {
        if (LocalStoragePath.#field_7918 === undefined) {
            throw new Error('1977 ');
        }
        if (arg0 === undefined) {
            return LocalStoragePath.#field_7918;
        }
        return LocalStoragePath.#field_7918 + arg0 + '.';
    }
}
