import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { class_121 } from '../../unidentified/class_121';

// 855 obf: bootstrap.wa.h
// 855 obf: bootstrap.wa
export class MaterialRawLoader {
    // 855 obf: bootstrap.wa.g
    static #field_4335: {
        // 855 obf: bootstrap._ucr
        method_153: (arg0: unknown) => unknown;

        // 855 obf: bootstrap._ucw
        method_154: (arg0: unknown, arg1: number) => unknown;

        // 855 obf: bootstrap._qjd
        method_155: (arg0: unknown) => { method_156: (arg0: number) => number };

        // 855 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 855 obf: bootstrap.wa.e
    static #field_4336: unknown;

    // 855 obf: bootstrap.wa.i
    static readonly #field_4337 = 65535;

    // 855 obf: bootstrap.wa.d
    static #field_4338 = 0;

    // 855 obf: bootstrap.wa.b
    static #field_4339 = 0;

    // 855 obf: bootstrap.wa.a
    static #field_4340: class_121[] | null = null;

    // 855 obf: bootstrap.wa.c
    static #field_4341: class_121 | null = null;

    private constructor() {}

    // 855 obf: bootstrap.wa._udl
    static getMaterialCount(): number {
        return MaterialRawLoader.#field_4338;
    }

    // 855 obf: bootstrap.wa._udm
    static getMaterialArrayLength(): number {
        return MaterialRawLoader.#field_4339;
    }

    // 855 obf: bootstrap.wa._bg
    static method_1(
        arg0: {
            // 855 obf: bootstrap._ucr
            method_153: (arg0: unknown) => unknown;

            // 855 obf: bootstrap._ucw
            method_154: (arg0: unknown, arg1: number) => unknown;

            // 855 obf: bootstrap._qjd
            method_155: (arg0: unknown) => { method_156: (arg0: number) => number };

            // 855 obf: bootstrap.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown
    ): void {
        MaterialRawLoader.#field_4335 = arg0;
        MaterialRawLoader.#field_4336 = arg1;
    }

    // 855 obf: bootstrap.wa._jd
    static method_93(): void {
        MaterialRawLoader.#field_4338 = 0;
        MaterialRawLoader.#field_4339 = 0;
        MaterialRawLoader.#field_4340 = null;
        MaterialRawLoader.#field_4341 = null;
    }

    // 855 obf: bootstrap.wa._udn
    static getMaterialRaws(): class_121[] | null {
        return MaterialRawLoader.#field_4340;
    }

    // 855 obf: bootstrap.wa._udo
    static getNullMaterialRaw(): class_121 | null {
        return MaterialRawLoader.#field_4341;
    }

    // 855 obf: bootstrap.wa._pn
    static service(): boolean {
        if (!MaterialRawLoader.#field_4335.method_153(MaterialRawLoader.#field_4336)) {
            return false;
        }
        if (MaterialRawLoader.#field_4340 === null) {
            const var1 = MaterialRawLoader.#field_4335.method_154(MaterialRawLoader.#field_4336, 0);
            if (var1) {
                MaterialRawLoader.#field_4339 = MaterialRawLoader.#field_4335.method_155(MaterialRawLoader.#field_4336).method_156(0);
                MaterialRawLoader.#field_4340 = new Array<class_121>(MaterialRawLoader.#field_4339 + 1);
                for (let var2 = 0; var2 < MaterialRawLoader.#field_4339; var2++) {
                    const var3 = MaterialRawLoader.#field_4335.getFile(MaterialRawLoader.#field_4336, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        MaterialRawLoader.#field_4340[var2] = new (
                            class_121 as (new (arg0: number, arg1: typeof var3) => class_121) & typeof class_121
                        )(var2, var3);
                        MaterialRawLoader.#field_4338++;
                    }
                }
                MaterialRawLoader.#field_4341 = new class_121(-1, null);
                return true;
            }
        }
        return false;
    }
}
