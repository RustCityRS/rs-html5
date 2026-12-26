import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { BillboardRaw } from './BillboardRaw';

// 783 obf: e.dit.d
// 783 obf: e.dit
export class BillboardRawLoader {
    // 783 obf: e.dit.b
    static #field_7984: {
        // 783 obf: e._lja
        indexReady: (arg0: unknown) => unknown;

        // 783 obf: e._lje
        groupReady: (arg0: unknown, arg1: number) => unknown;

        // 783 obf: e._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

        // 783 obf: e.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 783 obf: e.dit.a
    static #field_7985: unknown;

    // 783 obf: e.dit.c
    static #field_7986 = 0;

    // 783 obf: e.dit.g
    static #field_7987 = 0;

    // 783 obf: e.dit.e
    static #field_7988: BillboardRaw[] | null = null;

    private constructor() {}

    // 783 obf: e.dit._gmv
    static method_5600(): number {
        return BillboardRawLoader.#field_7986;
    }

    // 783 obf: e.dit._sdl
    static method_5683(): number {
        return BillboardRawLoader.#field_7987;
    }

    // 783 obf: e.dit._sdn
    static method_5684(): BillboardRaw[] | null {
        return BillboardRawLoader.#field_7988;
    }

    // 783 obf: e.dit._bg
    static init(
        arg0: {
            // 783 obf: e._lja
            indexReady: (arg0: unknown) => unknown;

            // 783 obf: e._lje
            groupReady: (arg0: unknown, arg1: number) => unknown;

            // 783 obf: e._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

            // 783 obf: e.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown
    ): void {
        BillboardRawLoader.#field_7984 = arg0;
        BillboardRawLoader.#field_7985 = arg1;
    }

    // 783 obf: e.dit._kb
    static destroy(): void {
        BillboardRawLoader.#field_7986 = 0;
        BillboardRawLoader.#field_7987 = 0;
        BillboardRawLoader.#field_7988 = null;
    }

    // 783 obf: e.dit._sdp
    static method_5685(arg0: number): BillboardRaw {
        return BillboardRawLoader.#field_7988![arg0];
    }

    // 783 obf: e.dit._qf
    static service(): boolean {
        if (!BillboardRawLoader.#field_7984.indexReady(BillboardRawLoader.#field_7985)) {
            return false;
        }
        if (BillboardRawLoader.#field_7988 === null) {
            const var1 = BillboardRawLoader.#field_7984.groupReady(BillboardRawLoader.#field_7985, 0);
            if (var1) {
                BillboardRawLoader.#field_7987 = BillboardRawLoader.#field_7984
                    .getIndex(BillboardRawLoader.#field_7985)
                    .getGroupFileArrayLength(0);
                BillboardRawLoader.#field_7988 = new Array<BillboardRaw>(BillboardRawLoader.#field_7987 + 1);
                for (let var2 = 0; var2 < BillboardRawLoader.#field_7987; var2++) {
                    const var3 = BillboardRawLoader.#field_7984.getFile(BillboardRawLoader.#field_7985, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        BillboardRawLoader.#field_7988[var2] = new (
                            BillboardRaw as (new (arg0: typeof var3) => BillboardRaw) & typeof BillboardRaw
                        )(var3);
                        BillboardRawLoader.#field_7986++;
                    }
                }
                return true;
            }
        }
        return false;
    }
}
