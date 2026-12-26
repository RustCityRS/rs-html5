import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { class_155 } from './class_155';

// 780 obf: bootstrap.sy.f
// 780 obf: bootstrap.sy
export class class_157 {
    // 780 obf: bootstrap.sy.b
    static #field_4667: {
        // 780 obf: bootstrap._srb
        method_536: (arg0: unknown) => unknown;

        // 780 obf: bootstrap._sri
        method_541: (arg0: unknown, arg1: number) => unknown;

        // 780 obf: bootstrap._srd
        method_537: (arg0: unknown) => { method_492: (arg0: number) => number };

        // 780 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 780 obf: bootstrap.sy.h
    static #field_4668: unknown;

    // 780 obf: bootstrap.sy.g
    static readonly #field_4669 = 65535;

    // 780 obf: bootstrap.sy.c
    static #field_4670 = 0;

    // 780 obf: bootstrap.sy.a
    static #field_4671 = 0;

    // 780 obf: bootstrap.sy.e
    static #field_4672: class_155[] | null = null;

    // 780 obf: bootstrap.sy.d
    static #field_4673: class_155 | null = null;

    private constructor() {}

    // 780 obf: bootstrap.sy._sru
    static method_782(): number {
        return class_157.#field_4670;
    }

    // 780 obf: bootstrap.sy._srw
    static method_783(): number {
        return class_157.#field_4671;
    }

    // 780 obf: bootstrap.sy._bi
    static method_7(
        arg0: {
            // 780 obf: bootstrap._srb
            method_536: (arg0: unknown) => unknown;

            // 780 obf: bootstrap._sri
            method_541: (arg0: unknown, arg1: number) => unknown;

            // 780 obf: bootstrap._srd
            method_537: (arg0: unknown) => { method_492: (arg0: number) => number };

            // 780 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown
    ): void {
        class_157.#field_4667 = arg0;
        class_157.#field_4668 = arg1;
    }

    // 780 obf: bootstrap.sy._iq
    static method_607(): void {
        class_157.#field_4670 = 0;
        class_157.#field_4671 = 0;
        class_157.#field_4672 = null;
        class_157.#field_4673 = null;
    }

    // 780 obf: bootstrap.sy._sry
    static method_784(): class_155[] | null {
        return class_157.#field_4672;
    }

    // 780 obf: bootstrap.sy._ssa
    static method_785(): class_155 | null {
        return class_157.#field_4673;
    }

    // 780 obf: bootstrap.sy._oy
    static method_452(): boolean {
        if (!class_157.#field_4667.method_536(class_157.#field_4668)) {
            return false;
        }
        if (class_157.#field_4672 === null) {
            const var1 = class_157.#field_4667.method_541(class_157.#field_4668, 0);
            if (var1) {
                class_157.#field_4671 = class_157.#field_4667.method_537(class_157.#field_4668).method_492(0);
                class_157.#field_4672 = new Array<class_155>(class_157.#field_4671 + 1);
                for (let var2 = 0; var2 < class_157.#field_4671; var2++) {
                    const var3 = class_157.#field_4667.getFile(class_157.#field_4668, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        class_157.#field_4672[var2] = new (class_155 as (new (arg0: typeof var3) => class_155) & typeof class_155)(var3);
                        class_157.#field_4670++;
                    }
                }
                class_157.#field_4673 = new class_155(null);
                return true;
            }
        }
        return false;
    }
}
