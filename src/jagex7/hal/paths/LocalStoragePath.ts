// 855 obf: bootstrap.ccs.b
// 855 obf: bootstrap.ccs
export class LocalStoragePath {
    // 855 obf: bootstrap.ccs.a
    static #field_4404: string;

    private constructor() {}

    // 855 obf: bootstrap.ccs._uvh
    static method_249(
        arg0: {
            // 855 obf: bootstrap.id
            id: number;
        },
        arg1: string
    ): string {
        return 'jagex.' + arg0.id + '.' + arg1 + '.';
    }

    // 855 obf: bootstrap.ccs._bg
    static method_1(
        arg0: {
            // 855 obf: bootstrap.id
            id: number;
        },
        arg1: string
    ): void {
        LocalStoragePath.#field_4404 = LocalStoragePath.method_249(arg0, arg1);
    }

    // 855 obf: bootstrap.ccs._uvi
    static method_250(arg0?: string): string {
        if (LocalStoragePath.#field_4404 === undefined) {
            throw new Error('1619 ');
        }
        if (arg0 === undefined) {
            return LocalStoragePath.#field_4404;
        }
        return LocalStoragePath.#field_4404 + arg0 + '.';
    }
}
