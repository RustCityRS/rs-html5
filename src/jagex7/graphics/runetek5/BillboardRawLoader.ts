import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { class_55 } from '../../unidentified/class_55';

// 780 obf: bootstrap.bud.e
// 780 obf: bootstrap.bud
export class BillboardRawLoader {
    // Candidate method: _oy = service
    // 780 obf: bootstrap.bud.b
    static #field_4741: {
        // 780 obf: bootstrap._srb
        method_536: (arg0: unknown) => unknown;

        // 780 obf: bootstrap._sri
        method_541: (arg0: unknown, arg1: number) => unknown;

        // 780 obf: bootstrap._srd
        method_537: (arg0: unknown) => { method_492: (arg0: number) => number };

        // 780 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 780 obf: bootstrap.bud.f
    static #field_4742: unknown;

    // 780 obf: bootstrap.bud.d
    static #field_4743 = 0;

    // 780 obf: bootstrap.bud.c
    static #field_4744 = 0;

    // 780 obf: bootstrap.bud.a
    static #field_4745: class_55[] | null = null;

    private constructor() {}

    // 780 obf: bootstrap.bud._fvf
    static method_885(): number {
        return BillboardRawLoader.#field_4743;
    }

    // 780 obf: bootstrap.bud._lhf
    static method_895(): number {
        return BillboardRawLoader.#field_4744;
    }

    // 780 obf: bootstrap.bud._lhg
    static method_896(): class_55[] | null {
        return BillboardRawLoader.#field_4745;
    }

    // 780 obf: bootstrap.bud._bi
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
        BillboardRawLoader.#field_4741 = arg0;
        BillboardRawLoader.#field_4742 = arg1;
    }

    // 780 obf: bootstrap.bud._iq
    static method_607(): void {
        BillboardRawLoader.#field_4743 = 0;
        BillboardRawLoader.#field_4744 = 0;
        BillboardRawLoader.#field_4745 = null;
    }

    // 780 obf: bootstrap.bud._lhi
    static method_897(arg0: number): class_55 {
        return BillboardRawLoader.#field_4745![arg0];
    }

    // 780 obf: bootstrap.bud._oy
    static method_452(): boolean {
        if (!BillboardRawLoader.#field_4741.method_536(BillboardRawLoader.#field_4742)) {
            return false;
        }
        if (BillboardRawLoader.#field_4745 === null) {
            const var1 = BillboardRawLoader.#field_4741.method_541(BillboardRawLoader.#field_4742, 0);
            if (var1) {
                BillboardRawLoader.#field_4744 = BillboardRawLoader.#field_4741.method_537(BillboardRawLoader.#field_4742).method_492(0);
                BillboardRawLoader.#field_4745 = new Array<class_55>(BillboardRawLoader.#field_4744 + 1);
                for (let var2 = 0; var2 < BillboardRawLoader.#field_4744; var2++) {
                    const var3 = BillboardRawLoader.#field_4741.getFile(BillboardRawLoader.#field_4742, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        BillboardRawLoader.#field_4745[var2] = new (class_55 as (new (arg0: typeof var3) => class_55) & typeof class_55)(
                            var3
                        );
                        BillboardRawLoader.#field_4743++;
                    }
                }
                return true;
            }
        }
        return false;
    }
}
