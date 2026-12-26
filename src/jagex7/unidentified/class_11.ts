import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { class_113 } from './class_113';

// 789 obf: bootstrap.bcg.e
// 789 obf: bootstrap.bcg
export class class_11 {
    // 789 obf: bootstrap.bcg.b
    static #field_4343: {
        // 789 obf: bootstrap._tci
        method_129: (arg0: unknown) => unknown;

        // 789 obf: bootstrap._tcn
        method_130: (arg0: unknown, arg1: number) => unknown;

        // 789 obf: bootstrap._prr
        method_131: (arg0: unknown) => { method_132: (arg0: number) => number };

        // 789 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 789 obf: bootstrap.bcg.d
    static #field_4344: unknown;

    // 789 obf: bootstrap.bcg.g
    static readonly #field_4345 = 65535;

    // 789 obf: bootstrap.bcg.f
    static #field_4346 = 0;

    // 789 obf: bootstrap.bcg.c
    static #field_4347 = 0;

    // 789 obf: bootstrap.bcg.h
    static #field_4348: class_113[] | null = null;

    // 789 obf: bootstrap.bcg.a
    static #field_4349: class_113 | null = null;

    private constructor() {}

    // 789 obf: bootstrap.bcg._tda
    static method_133(): number {
        return class_11.#field_4346;
    }

    // 789 obf: bootstrap.bcg._tdc
    static method_134(): number {
        return class_11.#field_4347;
    }

    // 789 obf: bootstrap.bcg._bi
    static method_27(
        arg0: {
            // 789 obf: bootstrap._tci
            method_129: (arg0: unknown) => unknown;

            // 789 obf: bootstrap._tcn
            method_130: (arg0: unknown, arg1: number) => unknown;

            // 789 obf: bootstrap._prr
            method_131: (arg0: unknown) => { method_132: (arg0: number) => number };

            // 789 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown
    ): void {
        class_11.#field_4343 = arg0;
        class_11.#field_4344 = arg1;
    }

    // 789 obf: bootstrap.bcg._jc
    static method_135(): void {
        class_11.#field_4346 = 0;
        class_11.#field_4347 = 0;
        class_11.#field_4348 = null;
        class_11.#field_4349 = null;
    }

    // 789 obf: bootstrap.bcg._tde
    static method_136(): class_113[] | null {
        return class_11.#field_4348;
    }

    // 789 obf: bootstrap.bcg._tdg
    static method_137(): class_113 | null {
        return class_11.#field_4349;
    }

    // 789 obf: bootstrap.bcg._ph
    static method_138(): boolean {
        if (!class_11.#field_4343.method_129(class_11.#field_4344)) {
            return false;
        }
        if (class_11.#field_4348 === null) {
            const var1 = class_11.#field_4343.method_130(class_11.#field_4344, 0);
            if (var1) {
                class_11.#field_4347 = class_11.#field_4343.method_131(class_11.#field_4344).method_132(0);
                class_11.#field_4348 = new Array<class_113>(class_11.#field_4347 + 1);
                for (let var2 = 0; var2 < class_11.#field_4347; var2++) {
                    const var3 = class_11.#field_4343.getFile(class_11.#field_4344, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        class_11.#field_4348[var2] = new (class_113 as (new (arg0: typeof var3) => class_113) & typeof class_113)(var3);
                        class_11.#field_4346++;
                    }
                }
                class_11.#field_4349 = new class_113(null);
                return true;
            }
        }
        return false;
    }
}
