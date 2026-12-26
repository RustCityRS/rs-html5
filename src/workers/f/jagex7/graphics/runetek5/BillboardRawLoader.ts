import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { BillboardRaw } from './BillboardRaw';

// 855 obf: f.dit.d
// 855 obf: f.dit
export class BillboardRawLoader {
    // 855 obf: f.dit.b
    static #field_8292: {
        // 855 obf: f._lja
        indexReady: (arg0: unknown) => unknown;

        // 855 obf: f._lje
        groupReady: (arg0: unknown, arg1: number) => unknown;

        // 855 obf: f._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

        // 855 obf: f.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 855 obf: f.dit.a
    static #field_8293: unknown;

    // 855 obf: f.dit.c
    static #field_8294 = 0;

    // 855 obf: f.dit.g
    static #field_8295 = 0;

    // 855 obf: f.dit.e
    static #field_8296: BillboardRaw[] | null = null;

    private constructor() {}

    // 855 obf: f.dit._gmv
    static method_5832(): number {
        return BillboardRawLoader.#field_8294;
    }

    // 855 obf: f.dit._sdl
    static method_5910(): number {
        return BillboardRawLoader.#field_8295;
    }

    // 855 obf: f.dit._sdn
    static method_5911(): BillboardRaw[] | null {
        return BillboardRawLoader.#field_8296;
    }

    // 855 obf: f.dit._bg
    static init(
        arg0: {
            // 855 obf: f._lja
            indexReady: (arg0: unknown) => unknown;

            // 855 obf: f._lje
            groupReady: (arg0: unknown, arg1: number) => unknown;

            // 855 obf: f._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

            // 855 obf: f.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown
    ): void {
        BillboardRawLoader.#field_8292 = arg0;
        BillboardRawLoader.#field_8293 = arg1;
    }

    // 855 obf: f.dit._kb
    static destroy(): void {
        BillboardRawLoader.#field_8294 = 0;
        BillboardRawLoader.#field_8295 = 0;
        BillboardRawLoader.#field_8296 = null;
    }

    // 855 obf: f.dit._sdp
    static method_5912(arg0: number): BillboardRaw {
        return BillboardRawLoader.#field_8296![arg0];
    }

    // 855 obf: f.dit._qf
    static service(): boolean {
        if (!BillboardRawLoader.#field_8292.indexReady(BillboardRawLoader.#field_8293)) {
            return false;
        }
        if (BillboardRawLoader.#field_8296 === null) {
            const var1 = BillboardRawLoader.#field_8292.groupReady(BillboardRawLoader.#field_8293, 0);
            if (var1) {
                BillboardRawLoader.#field_8295 = BillboardRawLoader.#field_8292
                    .getIndex(BillboardRawLoader.#field_8293)
                    .getGroupFileArrayLength(0);
                BillboardRawLoader.#field_8296 = new Array<BillboardRaw>(BillboardRawLoader.#field_8295 + 1);
                for (let var2 = 0; var2 < BillboardRawLoader.#field_8295; var2++) {
                    const var3 = BillboardRawLoader.#field_8292.getFile(BillboardRawLoader.#field_8293, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        BillboardRawLoader.#field_8296[var2] = new (
                            BillboardRaw as (new (arg0: typeof var3) => BillboardRaw) & typeof BillboardRaw
                        )(var3);
                        BillboardRawLoader.#field_8294++;
                    }
                }
                return true;
            }
        }
        return false;
    }
}
