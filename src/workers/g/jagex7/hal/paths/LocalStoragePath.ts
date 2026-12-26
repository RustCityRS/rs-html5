// 822 obf: g.eoz.b
// 822 obf: g.eoz
export class LocalStoragePath {
    // 822 obf: g.eoz.a
    static #field_9480: string;

    private constructor() {}

    // 822 obf: g.eoz._npw
    static method_6546(
        arg0: {
            // 822 obf: g.id
            id: number;
        },
        arg1: string
    ): string {
        return 'jagex.' + arg0.id + '.' + arg1 + '.';
    }

    // 822 obf: g.eoz._bg
    static init(
        arg0: {
            // 822 obf: g.id
            id: number;
        },
        arg1: string
    ): void {
        LocalStoragePath.#field_9480 = LocalStoragePath.method_6546(arg0, arg1);
    }

    // 822 obf: g.eoz._npx
    static resolve(arg0?: string): string {
        if (LocalStoragePath.#field_9480 === undefined) {
            throw new Error('2701 ');
        }
        if (arg0 === undefined) {
            return LocalStoragePath.#field_9480;
        }
        return LocalStoragePath.#field_9480 + arg0 + '.';
    }
}
