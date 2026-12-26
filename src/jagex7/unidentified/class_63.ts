import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { class_102 } from './class_102';

// 822 obf: bootstrap.btl.e
// 822 obf: bootstrap.btl
export class class_63 {
    // 822 obf: bootstrap.btl.d
    static #field_4380: {
        // 822 obf: bootstrap._tql
        method_144: (arg0: unknown) => unknown;

        // 822 obf: bootstrap._tqr
        method_145: (arg0: unknown, arg1: number) => unknown;

        // 822 obf: bootstrap._pzr
        method_146: (arg0: unknown) => { method_147: (arg0: number) => number };

        // 822 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 822 obf: bootstrap.btl.c
    static #field_4381: unknown;

    // 822 obf: bootstrap.btl.h
    static readonly #field_4382 = 65535;

    // 822 obf: bootstrap.btl.a
    static #field_4383 = 0;

    // 822 obf: bootstrap.btl.i
    static #field_4384 = 0;

    // 822 obf: bootstrap.btl.g
    static #field_4385: class_102[] | null = null;

    // 822 obf: bootstrap.btl.b
    static #field_4386: class_102 | null = null;

    private constructor() {}

    // 822 obf: bootstrap.btl._trd
    static method_148(): number {
        return class_63.#field_4383;
    }

    // 822 obf: bootstrap.btl._trf
    static method_149(): number {
        return class_63.#field_4384;
    }

    // 822 obf: bootstrap.btl._bg
    static method_1(
        arg0: {
            // 822 obf: bootstrap._tql
            method_144: (arg0: unknown) => unknown;

            // 822 obf: bootstrap._tqr
            method_145: (arg0: unknown, arg1: number) => unknown;

            // 822 obf: bootstrap._pzr
            method_146: (arg0: unknown) => { method_147: (arg0: number) => number };

            // 822 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown
    ): void {
        class_63.#field_4380 = arg0;
        class_63.#field_4381 = arg1;
    }

    // 822 obf: bootstrap.btl._jk
    static method_150(): void {
        class_63.#field_4383 = 0;
        class_63.#field_4384 = 0;
        class_63.#field_4385 = null;
        class_63.#field_4386 = null;
    }

    // 822 obf: bootstrap.btl._trg
    static method_151(): class_102[] | null {
        return class_63.#field_4385;
    }

    // 822 obf: bootstrap.btl._trh
    static method_152(): class_102 | null {
        return class_63.#field_4386;
    }

    // 822 obf: bootstrap.btl._pj
    static service(): boolean {
        if (!class_63.#field_4380.method_144(class_63.#field_4381)) {
            return false;
        }
        if (class_63.#field_4385 === null) {
            const var1 = class_63.#field_4380.method_145(class_63.#field_4381, 0);
            if (var1) {
                class_63.#field_4384 = class_63.#field_4380.method_146(class_63.#field_4381).method_147(0);
                class_63.#field_4385 = new Array<class_102>(class_63.#field_4384 + 1);
                for (let var2 = 0; var2 < class_63.#field_4384; var2++) {
                    const var3 = class_63.#field_4380.getFile(class_63.#field_4381, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        class_63.#field_4385[var2] = new (class_102 as (new (arg0: typeof var3) => class_102) & typeof class_102)(var3);
                        class_63.#field_4383++;
                    }
                }
                class_63.#field_4386 = new class_102(null);
                return true;
            }
        }
        return false;
    }
}
