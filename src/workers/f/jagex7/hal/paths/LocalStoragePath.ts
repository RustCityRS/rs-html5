// 789 obf: f.eoz.b
// 789 obf: f.eoz
export class LocalStoragePath {
    // 789 obf: f.eoz.a
    static #field_9251: string;

    private constructor() {}

    // 789 obf: f.eoz._npw
    static method_6391(
        arg0: {
            // 789 obf: f.id
            id: number;
        },
        arg1: string
    ): string {
        return 'jagex.' + arg0.id + '.' + arg1 + '.';
    }

    // 789 obf: f.eoz._bg
    static init(
        arg0: {
            // 789 obf: f.id
            id: number;
        },
        arg1: string
    ): void {
        LocalStoragePath.#field_9251 = LocalStoragePath.method_6391(arg0, arg1);
    }

    // 789 obf: f.eoz._npx
    static resolve(arg0?: string): string {
        if (LocalStoragePath.#field_9251 === undefined) {
            throw new Error('2701 ');
        }
        if (arg0 === undefined) {
            return LocalStoragePath.#field_9251;
        }
        return LocalStoragePath.#field_9251 + arg0 + '.';
    }
}
