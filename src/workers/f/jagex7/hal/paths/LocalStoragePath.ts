// 855 obf: f.dto.b
// 855 obf: f.dto
export class LocalStoragePath {
    // 855 obf: f.dto.a
    static #field_7890: string;

    private constructor() {}

    // 855 obf: f.dto._npw
    static method_5483(
        arg0: {
            // 855 obf: f.id
            id: number;
        },
        arg1: string
    ): string {
        return 'jagex.' + arg0.id + '.' + arg1 + '.';
    }

    // 855 obf: f.dto._bg
    static init(
        arg0: {
            // 855 obf: f.id
            id: number;
        },
        arg1: string
    ): void {
        LocalStoragePath.#field_7890 = LocalStoragePath.method_5483(arg0, arg1);
    }

    // 855 obf: f.dto._npx
    static resolve(arg0?: string): string {
        if (LocalStoragePath.#field_7890 === undefined) {
            throw new Error('1977 ');
        }
        if (arg0 === undefined) {
            return LocalStoragePath.#field_7890;
        }
        return LocalStoragePath.#field_7890 + arg0 + '.';
    }
}
