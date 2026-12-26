// 780 obf: g.eoz.b
// 780 obf: g.eoz
export class LocalStoragePath {
    // 780 obf: g.eoz.a
    static #field_9111: string;

    private constructor() {}

    // 780 obf: g.eoz._npw
    static method_6280(
        arg0: {
            // 780 obf: g.id
            id: number;
        },
        arg1: string
    ): string {
        return 'jagex.' + arg0.id + '.' + arg1 + '.';
    }

    // 780 obf: g.eoz._bg
    static init(
        arg0: {
            // 780 obf: g.id
            id: number;
        },
        arg1: string
    ): void {
        LocalStoragePath.#field_9111 = LocalStoragePath.method_6280(arg0, arg1);
    }

    // 780 obf: g.eoz._npx
    static resolve(arg0?: string): string {
        if (LocalStoragePath.#field_9111 === undefined) {
            throw new Error('2701 ');
        }
        if (arg0 === undefined) {
            return LocalStoragePath.#field_9111;
        }
        return LocalStoragePath.#field_9111 + arg0 + '.';
    }
}
