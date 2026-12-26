// 854 obf: f.dto.b
// 854 obf: f.dto
export class LocalStoragePath {
    // 854 obf: f.dto.a
    static #field_7898: string;

    private constructor() {}

    // 854 obf: f.dto._npw
    static method_5475(
        arg0: {
            // 854 obf: f.id
            id: number;
        },
        arg1: string
    ): string {
        return 'jagex.' + arg0.id + '.' + arg1 + '.';
    }

    // 854 obf: f.dto._bg
    static init(
        arg0: {
            // 854 obf: f.id
            id: number;
        },
        arg1: string
    ): void {
        LocalStoragePath.#field_7898 = LocalStoragePath.method_5475(arg0, arg1);
    }

    // 854 obf: f.dto._npx
    static resolve(arg0?: string): string {
        if (LocalStoragePath.#field_7898 === undefined) {
            throw new Error('1977 ');
        }
        if (arg0 === undefined) {
            return LocalStoragePath.#field_7898;
        }
        return LocalStoragePath.#field_7898 + arg0 + '.';
    }
}
