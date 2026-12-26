import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { class_30 } from '../../unidentified/class_30';

// 822 obf: bootstrap.bta.g
// 822 obf: bootstrap.bta
export class BillboardRawLoader {
    // 822 obf: bootstrap.bta.e
    static #field_4710: {
        // 822 obf: bootstrap._tql
        method_144: (arg0: unknown) => unknown;

        // 822 obf: bootstrap._tqr
        method_145: (arg0: unknown, arg1: number) => unknown;

        // 822 obf: bootstrap._pzr
        method_146: (arg0: unknown) => { method_147: (arg0: number) => number };

        // 822 obf: bootstrap.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 822 obf: bootstrap.bta.b
    static #field_4711: unknown;

    // 822 obf: bootstrap.bta.d
    static #field_4712 = 0;

    // 822 obf: bootstrap.bta.a
    static #field_4713 = 0;

    // 822 obf: bootstrap.bta.c
    static #field_4714: class_30[] | null = null;

    private constructor() {}

    // 822 obf: bootstrap.bta._gap
    static method_585(): number {
        return BillboardRawLoader.#field_4712;
    }

    // 822 obf: bootstrap.bta._lpt
    static method_798(): number {
        return BillboardRawLoader.#field_4713;
    }

    // 822 obf: bootstrap.bta._lpu
    static method_799(): class_30[] | null {
        return BillboardRawLoader.#field_4714;
    }

    // 822 obf: bootstrap.bta._bg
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
        BillboardRawLoader.#field_4710 = arg0;
        BillboardRawLoader.#field_4711 = arg1;
    }

    // 822 obf: bootstrap.bta._jk
    static method_150(): void {
        BillboardRawLoader.#field_4712 = 0;
        BillboardRawLoader.#field_4713 = 0;
        BillboardRawLoader.#field_4714 = null;
    }

    // 822 obf: bootstrap.bta._lpv
    static method_800(arg0: number): class_30 {
        return BillboardRawLoader.#field_4714![arg0];
    }

    // 822 obf: bootstrap.bta._pj
    static service(): boolean {
        if (!BillboardRawLoader.#field_4710.method_144(BillboardRawLoader.#field_4711)) {
            return false;
        }
        if (BillboardRawLoader.#field_4714 === null) {
            const var1 = BillboardRawLoader.#field_4710.method_145(BillboardRawLoader.#field_4711, 0);
            if (var1) {
                BillboardRawLoader.#field_4713 = BillboardRawLoader.#field_4710.method_146(BillboardRawLoader.#field_4711).method_147(0);
                BillboardRawLoader.#field_4714 = new Array<class_30>(BillboardRawLoader.#field_4713 + 1);
                for (let var2 = 0; var2 < BillboardRawLoader.#field_4713; var2++) {
                    const var3 = BillboardRawLoader.#field_4710.getFile(BillboardRawLoader.#field_4711, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        BillboardRawLoader.#field_4714[var2] = new (class_30 as (new (arg0: typeof var3) => class_30) & typeof class_30)(
                            var3
                        );
                        BillboardRawLoader.#field_4712++;
                    }
                }
                return true;
            }
        }
        return false;
    }
}
