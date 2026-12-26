import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { class_62 } from '../../unidentified/class_62';

// 789 obf: bootstrap.bia.f
// 789 obf: bootstrap.bia
export class BillboardRawLoader {
    // Candidate method: _ph = service
    // 789 obf: bootstrap.bia.d
    static #field_4691: {
        // 789 obf: bootstrap._tci
        method_129: (arg0: unknown) => unknown;

        // 789 obf: bootstrap._tcn
        method_130: (arg0: unknown, arg1: number) => unknown;

        // 789 obf: bootstrap._prr
        method_131: (arg0: unknown) => { method_132: (arg0: number) => number };

        // 789 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 789 obf: bootstrap.bia.c
    static #field_4692: unknown;

    // 789 obf: bootstrap.bia.b
    static #field_4693 = 0;

    // 789 obf: bootstrap.bia.e
    static #field_4694 = 0;

    // 789 obf: bootstrap.bia.a
    static #field_4695: class_62[] | null = null;

    private constructor() {}

    // 789 obf: bootstrap.bia._fxt
    static method_409(): number {
        return BillboardRawLoader.#field_4693;
    }

    // 789 obf: bootstrap.bia._llg
    static method_852(): number {
        return BillboardRawLoader.#field_4694;
    }

    // 789 obf: bootstrap.bia._llh
    static method_853(): class_62[] | null {
        return BillboardRawLoader.#field_4695;
    }

    // 789 obf: bootstrap.bia._bi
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
        BillboardRawLoader.#field_4691 = arg0;
        BillboardRawLoader.#field_4692 = arg1;
    }

    // 789 obf: bootstrap.bia._jc
    static method_135(): void {
        BillboardRawLoader.#field_4693 = 0;
        BillboardRawLoader.#field_4694 = 0;
        BillboardRawLoader.#field_4695 = null;
    }

    // 789 obf: bootstrap.bia._lli
    static method_854(arg0: number): class_62 {
        return BillboardRawLoader.#field_4695![arg0];
    }

    // 789 obf: bootstrap.bia._ph
    static method_138(): boolean {
        if (!BillboardRawLoader.#field_4691.method_129(BillboardRawLoader.#field_4692)) {
            return false;
        }
        if (BillboardRawLoader.#field_4695 === null) {
            const var1 = BillboardRawLoader.#field_4691.method_130(BillboardRawLoader.#field_4692, 0);
            if (var1) {
                BillboardRawLoader.#field_4694 = BillboardRawLoader.#field_4691.method_131(BillboardRawLoader.#field_4692).method_132(0);
                BillboardRawLoader.#field_4695 = new Array<class_62>(BillboardRawLoader.#field_4694 + 1);
                for (let var2 = 0; var2 < BillboardRawLoader.#field_4694; var2++) {
                    const var3 = BillboardRawLoader.#field_4691.getFile(BillboardRawLoader.#field_4692, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        BillboardRawLoader.#field_4695[var2] = new (class_62 as (new (arg0: typeof var3) => class_62) & typeof class_62)(
                            var3
                        );
                        BillboardRawLoader.#field_4693++;
                    }
                }
                return true;
            }
        }
        return false;
    }
}
