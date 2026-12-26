// 780 obf: e.dto.b
// 780 obf: e.dto
export class LocalStoragePath {
    // 780 obf: e.dto.a
    static #field_7554: string;

    private constructor() {}

    // 780 obf: e.dto._npw
    static method_5222(
        arg0: {
            // 780 obf: e.id
            id: number;
        },
        arg1: string
    ): string {
        return 'jagex.' + arg0.id + '.' + arg1 + '.';
    }

    // 780 obf: e.dto._bg
    static init(
        arg0: {
            // 780 obf: e.id
            id: number;
        },
        arg1: string
    ): void {
        LocalStoragePath.#field_7554 = LocalStoragePath.method_5222(arg0, arg1);
    }

    // 780 obf: e.dto._npx
    static resolve(arg0?: string): string {
        if (LocalStoragePath.#field_7554 === undefined) {
            throw new Error('1977 ');
        }
        if (arg0 === undefined) {
            return LocalStoragePath.#field_7554;
        }
        return LocalStoragePath.#field_7554 + arg0 + '.';
    }
}
