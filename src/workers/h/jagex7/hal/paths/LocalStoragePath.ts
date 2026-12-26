// 855 obf: h.eoz.b
// 855 obf: h.eoz
export class LocalStoragePath {
    // 855 obf: h.eoz.a
    static #field_9453: string;

    private constructor() {}

    // 855 obf: h.eoz._npw
    static method_6535(
        arg0: {
            // 855 obf: h.id
            id: number;
        },
        arg1: string
    ): string {
        return 'jagex.' + arg0.id + '.' + arg1 + '.';
    }

    // 855 obf: h.eoz._bg
    static init(
        arg0: {
            // 855 obf: h.id
            id: number;
        },
        arg1: string
    ): void {
        LocalStoragePath.#field_9453 = LocalStoragePath.method_6535(arg0, arg1);
    }

    // 855 obf: h.eoz._npx
    static resolve(arg0?: string): string {
        if (LocalStoragePath.#field_9453 === undefined) {
            throw new Error('2701 ');
        }
        if (arg0 === undefined) {
            return LocalStoragePath.#field_9453;
        }
        return LocalStoragePath.#field_9453 + arg0 + '.';
    }
}
