// 831 obf: d.dto.b
// 831 obf: d.dto
export class LocalStoragePath {
    // 831 obf: d.dto.a
    static #field_7962: string;

    private constructor() {}

    // 831 obf: d.dto._npw
    static method_5464(
        arg0: {
            // 831 obf: d.id
            id: number;
        },
        arg1: string
    ): string {
        return 'jagex.' + arg0.id + '.' + arg1 + '.';
    }

    // 831 obf: d.dto._bg
    static init(
        arg0: {
            // 831 obf: d.id
            id: number;
        },
        arg1: string
    ): void {
        LocalStoragePath.#field_7962 = LocalStoragePath.method_5464(arg0, arg1);
    }

    // 831 obf: d.dto._npx
    static resolve(arg0?: string): string {
        if (LocalStoragePath.#field_7962 === undefined) {
            throw new Error('1977 ');
        }
        if (arg0 === undefined) {
            return LocalStoragePath.#field_7962;
        }
        return LocalStoragePath.#field_7962 + arg0 + '.';
    }
}
