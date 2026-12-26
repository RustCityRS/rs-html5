// 780 obf: bootstrap.bmf.b
// 780 obf: bootstrap.bmf
export class LocalStoragePath {
    // 780 obf: bootstrap.bmf.a
    static #field_4374: string;

    private constructor() {}

    // 780 obf: bootstrap.bmf._thi
    static method_440(
        arg0: {
            // 780 obf: bootstrap.id
            id: number;
        },
        arg1: string
    ): string {
        return 'jagex.' + arg0.id + '.' + arg1 + '.';
    }

    // 780 obf: bootstrap.bmf._bi
    static method_7(
        arg0: {
            // 780 obf: bootstrap.id
            id: number;
        },
        arg1: string
    ): void {
        LocalStoragePath.#field_4374 = LocalStoragePath.method_440(arg0, arg1);
    }

    // 780 obf: bootstrap.bmf._thk
    static method_441(arg0?: string): string {
        if (LocalStoragePath.#field_4374 === undefined) {
            throw new Error('1406 ');
        }
        if (arg0 === undefined) {
            return LocalStoragePath.#field_4374;
        }
        return LocalStoragePath.#field_4374 + arg0 + '.';
    }
}
