// 789 obf: e.dto.b
// 789 obf: e.dto
export class LocalStoragePath {
    // 789 obf: e.dto.a
    static #field_7691: string;

    private constructor() {}

    // 789 obf: e.dto._npw
    static method_5335(
        arg0: {
            // 789 obf: e.id
            id: number;
        },
        arg1: string
    ): string {
        return 'jagex.' + arg0.id + '.' + arg1 + '.';
    }

    // 789 obf: e.dto._bg
    static init(
        arg0: {
            // 789 obf: e.id
            id: number;
        },
        arg1: string
    ): void {
        LocalStoragePath.#field_7691 = LocalStoragePath.method_5335(arg0, arg1);
    }

    // 789 obf: e.dto._npx
    static resolve(arg0?: string): string {
        if (LocalStoragePath.#field_7691 === undefined) {
            throw new Error('1977 ');
        }
        if (arg0 === undefined) {
            return LocalStoragePath.#field_7691;
        }
        return LocalStoragePath.#field_7691 + arg0 + '.';
    }
}
