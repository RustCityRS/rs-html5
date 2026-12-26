// 783 obf: bootstrap.il.b
// 783 obf: bootstrap.il
export class LocalStoragePath {
    // 783 obf: bootstrap.il.a
    static #field_4203: string;

    private constructor() {}

    // 783 obf: bootstrap.il._tio
    static method_339(
        arg0: {
            // 783 obf: bootstrap.id
            id: number;
        },
        arg1: string
    ): string {
        return 'jagex.' + arg0.id + '.' + arg1 + '.';
    }

    // 783 obf: bootstrap.il._bg
    static method_1(
        arg0: {
            // 783 obf: bootstrap.id
            id: number;
        },
        arg1: string
    ): void {
        LocalStoragePath.#field_4203 = LocalStoragePath.method_339(arg0, arg1);
    }

    // 783 obf: bootstrap.il._tiq
    static method_340(arg0?: string): string {
        if (LocalStoragePath.#field_4203 === undefined) {
            throw new Error('1691 ');
        }
        if (arg0 === undefined) {
            return LocalStoragePath.#field_4203;
        }
        return LocalStoragePath.#field_4203 + arg0 + '.';
    }
}
