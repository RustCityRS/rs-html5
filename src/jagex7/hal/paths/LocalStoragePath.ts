// 854 obf: bootstrap.ic.b
// 854 obf: bootstrap.ic
export class LocalStoragePath {
    // 854 obf: bootstrap.ic.a
    static #field_4463: string;

    private constructor() {}

    // 854 obf: bootstrap.ic._uvk
    static method_257(
        arg0: {
            // 854 obf: bootstrap.id
            id: number;
        },
        arg1: string
    ): string {
        return 'jagex.' + arg0.id + '.' + arg1 + '.';
    }

    // 854 obf: bootstrap.ic._bg
    static method_1(
        arg0: {
            // 854 obf: bootstrap.id
            id: number;
        },
        arg1: string
    ): void {
        LocalStoragePath.#field_4463 = LocalStoragePath.method_257(arg0, arg1);
    }

    // 854 obf: bootstrap.ic._uvm
    static method_258(arg0?: string): string {
        if (LocalStoragePath.#field_4463 === undefined) {
            throw new Error('1828 ');
        }
        if (arg0 === undefined) {
            return LocalStoragePath.#field_4463;
        }
        return LocalStoragePath.#field_4463 + arg0 + '.';
    }
}
