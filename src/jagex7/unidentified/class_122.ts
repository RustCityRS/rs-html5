import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { class_72 } from './class_72';

// 783 obf: bootstrap.jb.d
// 783 obf: bootstrap.jb
export class class_122 {
    // 783 obf: bootstrap.jb.e
    static #field_4679: {
        // 783 obf: bootstrap._srz
        method_307: (arg0: unknown) => unknown;

        // 783 obf: bootstrap._ssh
        method_308: (arg0: unknown, arg1: number) => unknown;

        // 783 obf: bootstrap._ssb
        method_309: (arg0: unknown) => { method_310: (arg0: number) => number };

        // 783 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 783 obf: bootstrap.jb.c
    static #field_4680: unknown;

    // 783 obf: bootstrap.jb.g
    static readonly #field_4681 = 65535;

    // 783 obf: bootstrap.jb.a
    static #field_4682 = 0;

    // 783 obf: bootstrap.jb.h
    static #field_4683 = 0;

    // 783 obf: bootstrap.jb.f
    static #field_4684: class_72[] | null = null;

    // 783 obf: bootstrap.jb.b
    static #field_4685: class_72 | null = null;

    private constructor() {}

    // 783 obf: bootstrap.jb._ssx
    static method_895(): number {
        return class_122.#field_4682;
    }

    // 783 obf: bootstrap.jb._ssy
    static method_896(): number {
        return class_122.#field_4683;
    }

    // 783 obf: bootstrap.jb._bg
    static method_1(
        arg0: {
            // 783 obf: bootstrap._srz
            method_307: (arg0: unknown) => unknown;

            // 783 obf: bootstrap._ssh
            method_308: (arg0: unknown, arg1: number) => unknown;

            // 783 obf: bootstrap._ssb
            method_309: (arg0: unknown) => { method_310: (arg0: number) => number };

            // 783 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown
    ): void {
        class_122.#field_4679 = arg0;
        class_122.#field_4680 = arg1;
    }

    // 783 obf: bootstrap.jb._it
    static method_68(): void {
        class_122.#field_4682 = 0;
        class_122.#field_4683 = 0;
        class_122.#field_4684 = null;
        class_122.#field_4685 = null;
    }

    // 783 obf: bootstrap.jb._ssz
    static method_897(): class_72[] | null {
        return class_122.#field_4684;
    }

    // 783 obf: bootstrap.jb._stb
    static method_898(): class_72 | null {
        return class_122.#field_4685;
    }

    // 783 obf: bootstrap.jb._pf
    static method_46(): boolean {
        if (!class_122.#field_4679.method_307(class_122.#field_4680)) {
            return false;
        }
        if (class_122.#field_4684 === null) {
            const var1 = class_122.#field_4679.method_308(class_122.#field_4680, 0);
            if (var1) {
                class_122.#field_4683 = class_122.#field_4679.method_309(class_122.#field_4680).method_310(0);
                class_122.#field_4684 = new Array<class_72>(class_122.#field_4683 + 1);
                for (let var2 = 0; var2 < class_122.#field_4683; var2++) {
                    const var3 = class_122.#field_4679.getFile(class_122.#field_4680, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        class_122.#field_4684[var2] = new (class_72 as (new (arg0: typeof var3) => class_72) & typeof class_72)(var3);
                        class_122.#field_4682++;
                    }
                }
                class_122.#field_4685 = new class_72(null);
                return true;
            }
        }
        return false;
    }
}
