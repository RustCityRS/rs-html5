// 783 obf: e.dto.b
// 783 obf: e.dto
export class LocalStoragePath {
    // 783 obf: e.dto.a
    static #field_7582: string;

    private constructor() {}

    // 783 obf: e.dto._npw
    static method_5252(
        arg0: {
            // 783 obf: e.id
            id: number;
        },
        arg1: string
    ): string {
        return 'jagex.' + arg0.id + '.' + arg1 + '.';
    }

    // 783 obf: e.dto._bg
    static init(
        arg0: {
            // 783 obf: e.id
            id: number;
        },
        arg1: string
    ): void {
        LocalStoragePath.#field_7582 = LocalStoragePath.method_5252(arg0, arg1);
    }

    // 783 obf: e.dto._npx
    static resolve(arg0?: string): string {
        if (LocalStoragePath.#field_7582 === undefined) {
            throw new Error('1977 ');
        }
        if (arg0 === undefined) {
            return LocalStoragePath.#field_7582;
        }
        return LocalStoragePath.#field_7582 + arg0 + '.';
    }
}
