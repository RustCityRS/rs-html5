// 831 obf: f.eoz.b
// 831 obf: f.eoz
export class LocalStoragePath {
    // 831 obf: f.eoz.a
    static #field_9523: string;

    private constructor() {}

    // 831 obf: f.eoz._npw
    static method_6523(
        arg0: {
            // 831 obf: f.id
            id: number;
        },
        arg1: string
    ): string {
        return 'jagex.' + arg0.id + '.' + arg1 + '.';
    }

    // 831 obf: f.eoz._bg
    static init(
        arg0: {
            // 831 obf: f.id
            id: number;
        },
        arg1: string
    ): void {
        LocalStoragePath.#field_9523 = LocalStoragePath.method_6523(arg0, arg1);
    }

    // 831 obf: f.eoz._npx
    static resolve(arg0?: string): string {
        if (LocalStoragePath.#field_9523 === undefined) {
            throw new Error('2701 ');
        }
        if (arg0 === undefined) {
            return LocalStoragePath.#field_9523;
        }
        return LocalStoragePath.#field_9523 + arg0 + '.';
    }
}
