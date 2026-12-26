import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { class_92 } from '../../unidentified/class_92';

// 854 obf: bootstrap.bmb.d
// 854 obf: bootstrap.bmb
export class BillboardRawLoader {
    // 854 obf: bootstrap.bmb.c
    static #field_4774: {
        // 854 obf: bootstrap._uco
        method_401: (arg0: unknown) => unknown;

        // 854 obf: bootstrap._uct
        method_402: (arg0: unknown, arg1: number) => unknown;

        // 854 obf: bootstrap._qix
        method_403: (arg0: unknown) => { method_404: (arg0: number) => number };

        // 854 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 854 obf: bootstrap.bmb.g
    static #field_4775: unknown;

    // 854 obf: bootstrap.bmb.e
    static #field_4776 = 0;

    // 854 obf: bootstrap.bmb.b
    static #field_4777 = 0;

    // 854 obf: bootstrap.bmb.a
    static #field_4778: class_92[] | null = null;

    private constructor() {}

    // 854 obf: bootstrap.bmb._fza
    static method_871(): number {
        return BillboardRawLoader.#field_4776;
    }

    // 854 obf: bootstrap.bmb._lva
    static method_880(): number {
        return BillboardRawLoader.#field_4777;
    }

    // 854 obf: bootstrap.bmb._lvc
    static method_881(): class_92[] | null {
        return BillboardRawLoader.#field_4778;
    }

    // 854 obf: bootstrap.bmb._bg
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
        BillboardRawLoader.#field_4774 = arg0;
        BillboardRawLoader.#field_4775 = arg1;
    }

    // 854 obf: bootstrap.bmb._jl
    static method_302(): void {
        BillboardRawLoader.#field_4776 = 0;
        BillboardRawLoader.#field_4777 = 0;
        BillboardRawLoader.#field_4778 = null;
    }

    // 854 obf: bootstrap.bmb._lve
    static method_882(arg0: number): class_92 {
        return BillboardRawLoader.#field_4778![arg0];
    }

    // 854 obf: bootstrap.bmb._pu
    static service(): boolean {
        if (!BillboardRawLoader.#field_4774.method_401(BillboardRawLoader.#field_4775)) {
            return false;
        }
        if (BillboardRawLoader.#field_4778 === null) {
            const var1 = BillboardRawLoader.#field_4774.method_402(BillboardRawLoader.#field_4775, 0);
            if (var1) {
                BillboardRawLoader.#field_4777 = BillboardRawLoader.#field_4774.method_403(BillboardRawLoader.#field_4775).method_404(0);
                BillboardRawLoader.#field_4778 = new Array<class_92>(BillboardRawLoader.#field_4777 + 1);
                for (let var2 = 0; var2 < BillboardRawLoader.#field_4777; var2++) {
                    const var3 = BillboardRawLoader.#field_4774.getFile(BillboardRawLoader.#field_4775, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        BillboardRawLoader.#field_4778[var2] = new (class_92 as (new (arg0: typeof var3) => class_92) & typeof class_92)(
                            var3
                        );
                        BillboardRawLoader.#field_4776++;
                    }
                }
                return true;
            }
        }
        return false;
    }
}
