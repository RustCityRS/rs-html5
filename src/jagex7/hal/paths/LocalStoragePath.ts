// 858 obf: bootstrap.gk.b
// 858 obf: bootstrap.gk
export class LocalStoragePath {
    // 858 obf: bootstrap.gk.a
    static #field_2739: string;

    private constructor() {}

    // 858 obf: bootstrap.gk._utu
    static method_136(
        arg0: {
            // 858 obf: bootstrap.id
            id: number;
        },
        arg1: string
    ): string {
        return 'jagex.' + arg0.id + '.' + arg1 + '.';
    }

    // 858 obf: bootstrap.gk._bf
    static method_7(
        arg0: {
            // 858 obf: bootstrap.id
            id: number;
        },
        arg1: string
    ): void {
        LocalStoragePath.#field_2739 = LocalStoragePath.method_136(arg0, arg1);
    }

    // 858 obf: bootstrap.gk._utv
    static resolve(arg0?: string): string {
        if (LocalStoragePath.#field_2739 === undefined) {
            throw new Error('1692 ');
        }
        if (arg0 === undefined) {
            return LocalStoragePath.#field_2739;
        }
        return LocalStoragePath.#field_2739 + arg0 + '.';
    }
}
