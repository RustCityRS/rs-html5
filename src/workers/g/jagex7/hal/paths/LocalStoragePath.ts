// 858 obf: g.eoz.b
// 858 obf: g.eoz
export class LocalStoragePath {
    // 858 obf: g.eoz.a
    static #field_7737: string;

    private constructor() {}

    // 858 obf: g.eoz._npw
    static method_5347(
        arg0: {
            // 858 obf: g.id
            id: number;
        },
        arg1: string
    ): string {
        return 'jagex.' + arg0.id + '.' + arg1 + '.';
    }

    // 858 obf: g.eoz._bg
    static init(
        arg0: {
            // 858 obf: g.id
            id: number;
        },
        arg1: string
    ): void {
        LocalStoragePath.#field_7737 = LocalStoragePath.method_5347(arg0, arg1);
    }

    // 858 obf: g.eoz._npx
    static resolve(arg0?: string): string {
        if (LocalStoragePath.#field_7737 === undefined) {
            throw new Error('2701 ');
        }
        if (arg0 === undefined) {
            return LocalStoragePath.#field_7737;
        }
        return LocalStoragePath.#field_7737 + arg0 + '.';
    }
}
