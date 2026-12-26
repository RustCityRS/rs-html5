import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { class_26 } from '../../unidentified/class_26';

// 855 obf: bootstrap.bxz.g
// 855 obf: bootstrap.bxz
export class BillboardRawLoader {
    // 855 obf: bootstrap.bxz.e
    static #field_4650: {
        // 855 obf: bootstrap._ucr
        method_153: (arg0: unknown) => unknown;

        // 855 obf: bootstrap._ucw
        method_154: (arg0: unknown, arg1: number) => unknown;

        // 855 obf: bootstrap._qjd
        method_155: (arg0: unknown) => { method_156: (arg0: number) => number };

        // 855 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 855 obf: bootstrap.bxz.c
    static #field_4651: unknown;

    // 855 obf: bootstrap.bxz.b
    static #field_4652 = 0;

    // 855 obf: bootstrap.bxz.d
    static #field_4653 = 0;

    // 855 obf: bootstrap.bxz.a
    static #field_4654: class_26[] | null = null;

    private constructor() {}

    // 855 obf: bootstrap.bxz._fzd
    static method_494(): number {
        return BillboardRawLoader.#field_4652;
    }

    // 855 obf: bootstrap.bxz._luw
    static method_495(): number {
        return BillboardRawLoader.#field_4653;
    }

    // 855 obf: bootstrap.bxz._luy
    static method_496(): class_26[] | null {
        return BillboardRawLoader.#field_4654;
    }

    // 855 obf: bootstrap.bxz._bg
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
        BillboardRawLoader.#field_4650 = arg0;
        BillboardRawLoader.#field_4651 = arg1;
    }

    // 855 obf: bootstrap.bxz._jd
    static method_93(): void {
        BillboardRawLoader.#field_4652 = 0;
        BillboardRawLoader.#field_4653 = 0;
        BillboardRawLoader.#field_4654 = null;
    }

    // 855 obf: bootstrap.bxz._lva
    static method_497(arg0: number): class_26 {
        return BillboardRawLoader.#field_4654![arg0];
    }

    // 855 obf: bootstrap.bxz._pn
    static service(): boolean {
        if (!BillboardRawLoader.#field_4650.method_153(BillboardRawLoader.#field_4651)) {
            return false;
        }
        if (BillboardRawLoader.#field_4654 === null) {
            const var1 = BillboardRawLoader.#field_4650.method_154(BillboardRawLoader.#field_4651, 0);
            if (var1) {
                BillboardRawLoader.#field_4653 = BillboardRawLoader.#field_4650.method_155(BillboardRawLoader.#field_4651).method_156(0);
                BillboardRawLoader.#field_4654 = new Array<class_26>(BillboardRawLoader.#field_4653 + 1);
                for (let var2 = 0; var2 < BillboardRawLoader.#field_4653; var2++) {
                    const var3 = BillboardRawLoader.#field_4650.getFile(BillboardRawLoader.#field_4651, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        BillboardRawLoader.#field_4654[var2] = new (class_26 as (new (arg0: typeof var3) => class_26) & typeof class_26)(
                            var3
                        );
                        BillboardRawLoader.#field_4652++;
                    }
                }
                return true;
            }
        }
        return false;
    }
}
