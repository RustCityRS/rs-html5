import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { class_123 } from './class_123';

// 831 obf: bootstrap.brj.g
// 831 obf: bootstrap.brj
export class class_54 {
    // 831 obf: bootstrap.brj.h
    static #field_4828: {
        // 831 obf: bootstrap._uap
        method_667: (arg0: unknown) => unknown;

        // 831 obf: bootstrap._uaw
        method_668: (arg0: unknown, arg1: number) => unknown;

        // 831 obf: bootstrap._qhg
        method_669: (arg0: unknown) => { method_670: (arg0: number) => number };

        // 831 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 831 obf: bootstrap.brj.c
    static #field_4829: unknown;

    // 831 obf: bootstrap.brj.i
    static readonly #field_4830 = 65535;

    // 831 obf: bootstrap.brj.d
    static #field_4831 = 0;

    // 831 obf: bootstrap.brj.b
    static #field_4832 = 0;

    // 831 obf: bootstrap.brj.a
    static #field_4833: class_123[] | null = null;

    // 831 obf: bootstrap.brj.e
    static #field_4834: class_123 | null = null;

    private constructor() {}

    // 831 obf: bootstrap.brj._ubj
    static method_734(): number {
        return class_54.#field_4831;
    }

    // 831 obf: bootstrap.brj._ubk
    static method_735(): number {
        return class_54.#field_4832;
    }

    // 831 obf: bootstrap.brj._bg
    static method_21(
        arg0: {
            // 831 obf: bootstrap._uap
            method_667: (arg0: unknown) => unknown;

            // 831 obf: bootstrap._uaw
            method_668: (arg0: unknown, arg1: number) => unknown;

            // 831 obf: bootstrap._qhg
            method_669: (arg0: unknown) => { method_670: (arg0: number) => number };

            // 831 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown
    ): void {
        class_54.#field_4828 = arg0;
        class_54.#field_4829 = arg1;
    }

    // 831 obf: bootstrap.brj._je
    static method_420(): void {
        class_54.#field_4831 = 0;
        class_54.#field_4832 = 0;
        class_54.#field_4833 = null;
        class_54.#field_4834 = null;
    }

    // 831 obf: bootstrap.brj._ubm
    static method_736(): class_123[] | null {
        return class_54.#field_4833;
    }

    // 831 obf: bootstrap.brj._ubo
    static method_737(): class_123 | null {
        return class_54.#field_4834;
    }

    // 831 obf: bootstrap.brj._pz
    static service(): boolean {
        if (!class_54.#field_4828.method_667(class_54.#field_4829)) {
            return false;
        }
        if (class_54.#field_4833 === null) {
            const var1 = class_54.#field_4828.method_668(class_54.#field_4829, 0);
            if (var1) {
                class_54.#field_4832 = class_54.#field_4828.method_669(class_54.#field_4829).method_670(0);
                class_54.#field_4833 = new Array<class_123>(class_54.#field_4832 + 1);
                for (let var2 = 0; var2 < class_54.#field_4832; var2++) {
                    const var3 = class_54.#field_4828.getFile(class_54.#field_4829, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        class_54.#field_4833[var2] = new (class_123 as (new (arg0: typeof var3) => class_123) & typeof class_123)(var3);
                        class_54.#field_4831++;
                    }
                }
                class_54.#field_4834 = new class_123(null);
                return true;
            }
        }
        return false;
    }
}
