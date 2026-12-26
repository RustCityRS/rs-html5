import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { BillboardRaw } from './BillboardRaw';

// 780 obf: e.dit.d
// 780 obf: e.dit
export class BillboardRawLoader {
    // 780 obf: e.dit.b
    static #field_7956: {
        // 780 obf: e._lja
        indexReady: (arg0: unknown) => unknown;

        // 780 obf: e._lje
        groupReady: (arg0: unknown, arg1: number) => unknown;

        // 780 obf: e._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

        // 780 obf: e.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 780 obf: e.dit.a
    static #field_7957: unknown;

    // 780 obf: e.dit.c
    static #field_7958 = 0;

    // 780 obf: e.dit.g
    static #field_7959 = 0;

    // 780 obf: e.dit.e
    static #field_7960: BillboardRaw[] | null = null;

    private constructor() {}

    // 780 obf: e.dit._gmv
    static method_5572(): number {
        return BillboardRawLoader.#field_7958;
    }

    // 780 obf: e.dit._sdl
    static method_5655(): number {
        return BillboardRawLoader.#field_7959;
    }

    // 780 obf: e.dit._sdn
    static method_5656(): BillboardRaw[] | null {
        return BillboardRawLoader.#field_7960;
    }

    // 780 obf: e.dit._bg
    static init(
        arg0: {
            // 780 obf: e._lja
            indexReady: (arg0: unknown) => unknown;

            // 780 obf: e._lje
            groupReady: (arg0: unknown, arg1: number) => unknown;

            // 780 obf: e._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

            // 780 obf: e.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown
    ): void {
        BillboardRawLoader.#field_7956 = arg0;
        BillboardRawLoader.#field_7957 = arg1;
    }

    // 780 obf: e.dit._kb
    static destroy(): void {
        BillboardRawLoader.#field_7958 = 0;
        BillboardRawLoader.#field_7959 = 0;
        BillboardRawLoader.#field_7960 = null;
    }

    // 780 obf: e.dit._sdp
    static method_5657(arg0: number): BillboardRaw {
        return BillboardRawLoader.#field_7960![arg0];
    }

    // 780 obf: e.dit._qf
    static service(): boolean {
        if (!BillboardRawLoader.#field_7956.indexReady(BillboardRawLoader.#field_7957)) {
            return false;
        }
        if (BillboardRawLoader.#field_7960 === null) {
            const var1 = BillboardRawLoader.#field_7956.groupReady(BillboardRawLoader.#field_7957, 0);
            if (var1) {
                BillboardRawLoader.#field_7959 = BillboardRawLoader.#field_7956
                    .getIndex(BillboardRawLoader.#field_7957)
                    .getGroupFileArrayLength(0);
                BillboardRawLoader.#field_7960 = new Array<BillboardRaw>(BillboardRawLoader.#field_7959 + 1);
                for (let var2 = 0; var2 < BillboardRawLoader.#field_7959; var2++) {
                    const var3 = BillboardRawLoader.#field_7956.getFile(BillboardRawLoader.#field_7957, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        BillboardRawLoader.#field_7960[var2] = new (
                            BillboardRaw as (new (arg0: typeof var3) => BillboardRaw) & typeof BillboardRaw
                        )(var3);
                        BillboardRawLoader.#field_7958++;
                    }
                }
                return true;
            }
        }
        return false;
    }
}
