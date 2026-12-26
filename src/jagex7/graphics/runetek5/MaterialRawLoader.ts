import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { class_97 } from '../../unidentified/class_97';

// 854 obf: bootstrap.boc.g
// 854 obf: bootstrap.boc
export class MaterialRawLoader {
    // 854 obf: bootstrap.boc.e
    static #field_4590: {
        // 854 obf: bootstrap._uco
        method_401: (arg0: unknown) => unknown;

        // 854 obf: bootstrap._uct
        method_402: (arg0: unknown, arg1: number) => unknown;

        // 854 obf: bootstrap._qix
        method_403: (arg0: unknown) => { method_404: (arg0: number) => number };

        // 854 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 854 obf: bootstrap.boc.i
    static #field_4591: unknown;

    // 854 obf: bootstrap.boc.h
    static readonly #field_4592 = 65535;

    // 854 obf: bootstrap.boc.c
    static #field_4593 = 0;

    // 854 obf: bootstrap.boc.b
    static #field_4594 = 0;

    // 854 obf: bootstrap.boc.a
    static #field_4595: class_97[] | null = null;

    // 854 obf: bootstrap.boc.d
    static #field_4596: class_97 | null = null;

    private constructor() {}

    // 854 obf: bootstrap.boc._udh
    static getMaterialCount(): number {
        return MaterialRawLoader.#field_4593;
    }

    // 854 obf: bootstrap.boc._udj
    static getMaterialArrayLength(): number {
        return MaterialRawLoader.#field_4594;
    }

    // 854 obf: bootstrap.boc._bg
    static method_1(
        arg0: {
            // 854 obf: bootstrap._uco
            method_401: (arg0: unknown) => unknown;

            // 854 obf: bootstrap._uct
            method_402: (arg0: unknown, arg1: number) => unknown;

            // 854 obf: bootstrap._qix
            method_403: (arg0: unknown) => { method_404: (arg0: number) => number };

            // 854 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown
    ): void {
        MaterialRawLoader.#field_4590 = arg0;
        MaterialRawLoader.#field_4591 = arg1;
    }

    // 854 obf: bootstrap.boc._jl
    static method_302(): void {
        MaterialRawLoader.#field_4593 = 0;
        MaterialRawLoader.#field_4594 = 0;
        MaterialRawLoader.#field_4595 = null;
        MaterialRawLoader.#field_4596 = null;
    }

    // 854 obf: bootstrap.boc._udl
    static getMaterialRaws(): class_97[] | null {
        return MaterialRawLoader.#field_4595;
    }

    // 854 obf: bootstrap.boc._udn
    static getNullMaterialRaw(): class_97 | null {
        return MaterialRawLoader.#field_4596;
    }

    // 854 obf: bootstrap.boc._pu
    static service(): boolean {
        if (!MaterialRawLoader.#field_4590.method_401(MaterialRawLoader.#field_4591)) {
            return false;
        }
        if (MaterialRawLoader.#field_4595 === null) {
            const var1 = MaterialRawLoader.#field_4590.method_402(MaterialRawLoader.#field_4591, 0);
            if (var1) {
                MaterialRawLoader.#field_4594 = MaterialRawLoader.#field_4590.method_403(MaterialRawLoader.#field_4591).method_404(0);
                MaterialRawLoader.#field_4595 = new Array<class_97>(MaterialRawLoader.#field_4594 + 1);
                for (let var2 = 0; var2 < MaterialRawLoader.#field_4594; var2++) {
                    const var3 = MaterialRawLoader.#field_4590.getFile(MaterialRawLoader.#field_4591, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        MaterialRawLoader.#field_4595[var2] = new (
                            class_97 as (new (arg0: number, arg1: typeof var3) => class_97) & typeof class_97
                        )(var2, var3);
                        MaterialRawLoader.#field_4593++;
                    }
                }
                MaterialRawLoader.#field_4596 = new class_97(-1, null);
                return true;
            }
        }
        return false;
    }
}
