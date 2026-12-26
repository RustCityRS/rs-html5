// 854 obf: g.eoz.b
// 854 obf: g.eoz
export class LocalStoragePath {
    // 854 obf: g.eoz.a
    static #field_9459: string;

    private constructor() {}

    // 854 obf: g.eoz._npw
    static method_6530(
        arg0: {
            // 854 obf: g.id
            id: number;
        },
        arg1: string
    ): string {
        return 'jagex.' + arg0.id + '.' + arg1 + '.';
    }

    // 854 obf: g.eoz._bg
    static init(
        arg0: {
            // 854 obf: g.id
            id: number;
        },
        arg1: string
    ): void {
        LocalStoragePath.#field_9459 = LocalStoragePath.method_6530(arg0, arg1);
    }

    // 854 obf: g.eoz._npx
    static resolve(arg0?: string): string {
        if (LocalStoragePath.#field_9459 === undefined) {
            throw new Error('2701 ');
        }
        if (arg0 === undefined) {
            return LocalStoragePath.#field_9459;
        }
        return LocalStoragePath.#field_9459 + arg0 + '.';
    }
}
