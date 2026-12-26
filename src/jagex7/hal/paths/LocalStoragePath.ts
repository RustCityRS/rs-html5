// 789 obf: bootstrap.gz.b
// 789 obf: bootstrap.gz
export class LocalStoragePath {
    // 789 obf: bootstrap.gz.a
    static #field_4550: string;

    private constructor() {}

    // 789 obf: bootstrap.gz._ttr
    static method_471(
        arg0: {
            // 789 obf: bootstrap.id
            id: number;
        },
        arg1: string
    ): string {
        return 'jagex.' + arg0.id + '.' + arg1 + '.';
    }

    // 789 obf: bootstrap.gz._bi
    static method_27(
        arg0: {
            // 789 obf: bootstrap.id
            id: number;
        },
        arg1: string
    ): void {
        LocalStoragePath.#field_4550 = LocalStoragePath.method_471(arg0, arg1);
    }

    // 789 obf: bootstrap.gz._ttt
    static method_472(arg0?: string): string {
        if (LocalStoragePath.#field_4550 === undefined) {
            throw new Error('1232 ');
        }
        if (arg0 === undefined) {
            return LocalStoragePath.#field_4550;
        }
        return LocalStoragePath.#field_4550 + arg0 + '.';
    }
}
