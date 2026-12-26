// 858 obf: f.dto.b
// 858 obf: f.dto
export class LocalStoragePath {
    // 858 obf: f.dto.a
    static #field_6174: string;

    private constructor() {}

    // 858 obf: f.dto._npw
    static method_4282(
        arg0: {
            // 858 obf: f.id
            id: number;
        },
        arg1: string
    ): string {
        return 'jagex.' + arg0.id + '.' + arg1 + '.';
    }

    // 858 obf: f.dto._bg
    static init(
        arg0: {
            // 858 obf: f.id
            id: number;
        },
        arg1: string
    ): void {
        LocalStoragePath.#field_6174 = LocalStoragePath.method_4282(arg0, arg1);
    }

    // 858 obf: f.dto._npx
    static resolve(arg0?: string): string {
        if (LocalStoragePath.#field_6174 === undefined) {
            throw new Error('1977 ');
        }
        if (arg0 === undefined) {
            return LocalStoragePath.#field_6174;
        }
        return LocalStoragePath.#field_6174 + arg0 + '.';
    }
}
