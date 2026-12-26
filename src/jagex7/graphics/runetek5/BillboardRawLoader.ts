import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { class_87 } from '../../unidentified/class_87';

// 831 obf: bootstrap.wm.c
// 831 obf: bootstrap.wm
export class BillboardRawLoader {
    // 831 obf: bootstrap.wm.d
    static #field_4735: {
        // 831 obf: bootstrap._uap
        method_667: (arg0: unknown) => unknown;

        // 831 obf: bootstrap._uaw
        method_668: (arg0: unknown, arg1: number) => unknown;

        // 831 obf: bootstrap._qhg
        method_669: (arg0: unknown) => { method_670: (arg0: number) => number };

        // 831 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 831 obf: bootstrap.wm.a
    static #field_4736: unknown;

    // 831 obf: bootstrap.wm.b
    static #field_4737 = 0;

    // 831 obf: bootstrap.wm.g
    static #field_4738 = 0;

    // 831 obf: bootstrap.wm.e
    static #field_4739: class_87[] | null = null;

    private constructor() {}

    // 831 obf: bootstrap.wm._gbo
    static method_330(): number {
        return BillboardRawLoader.#field_4737;
    }

    // 831 obf: bootstrap.wm._lvu
    static method_671(): number {
        return BillboardRawLoader.#field_4738;
    }

    // 831 obf: bootstrap.wm._lvv
    static method_672(): class_87[] | null {
        return BillboardRawLoader.#field_4739;
    }

    // 831 obf: bootstrap.wm._bg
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
        BillboardRawLoader.#field_4735 = arg0;
        BillboardRawLoader.#field_4736 = arg1;
    }

    // 831 obf: bootstrap.wm._je
    static method_420(): void {
        BillboardRawLoader.#field_4737 = 0;
        BillboardRawLoader.#field_4738 = 0;
        BillboardRawLoader.#field_4739 = null;
    }

    // 831 obf: bootstrap.wm._lvw
    static method_673(arg0: number): class_87 {
        return BillboardRawLoader.#field_4739![arg0];
    }

    // 831 obf: bootstrap.wm._pz
    static service(): boolean {
        if (!BillboardRawLoader.#field_4735.method_667(BillboardRawLoader.#field_4736)) {
            return false;
        }
        if (BillboardRawLoader.#field_4739 === null) {
            const var1 = BillboardRawLoader.#field_4735.method_668(BillboardRawLoader.#field_4736, 0);
            if (var1) {
                BillboardRawLoader.#field_4738 = BillboardRawLoader.#field_4735.method_669(BillboardRawLoader.#field_4736).method_670(0);
                BillboardRawLoader.#field_4739 = new Array<class_87>(BillboardRawLoader.#field_4738 + 1);
                for (let var2 = 0; var2 < BillboardRawLoader.#field_4738; var2++) {
                    const var3 = BillboardRawLoader.#field_4735.getFile(BillboardRawLoader.#field_4736, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        BillboardRawLoader.#field_4739[var2] = new (class_87 as (new (arg0: typeof var3) => class_87) & typeof class_87)(
                            var3
                        );
                        BillboardRawLoader.#field_4737++;
                    }
                }
                return true;
            }
        }
        return false;
    }
}
