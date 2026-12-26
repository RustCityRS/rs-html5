// 783 obf: g.eoz.b
// 783 obf: g.eoz
export class LocalStoragePath {
    // 783 obf: g.eoz.a
    static #field_9140: string;

    private constructor() {}

    // 783 obf: g.eoz._npw
    static method_6307(
        arg0: {
            // 783 obf: g.id
            id: number;
        },
        arg1: string
    ): string {
        return 'jagex.' + arg0.id + '.' + arg1 + '.';
    }

    // 783 obf: g.eoz._bg
    static init(
        arg0: {
            // 783 obf: g.id
            id: number;
        },
        arg1: string
    ): void {
        LocalStoragePath.#field_9140 = LocalStoragePath.method_6307(arg0, arg1);
    }

    // 783 obf: g.eoz._npx
    static resolve(arg0?: string): string {
        if (LocalStoragePath.#field_9140 === undefined) {
            throw new Error('2701 ');
        }
        if (arg0 === undefined) {
            return LocalStoragePath.#field_9140;
        }
        return LocalStoragePath.#field_9140 + arg0 + '.';
    }
}
