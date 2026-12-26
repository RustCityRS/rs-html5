import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { BillboardRaw } from './BillboardRaw';

// 789 obf: e.dit.d
// 789 obf: e.dit
export class BillboardRawLoader {
    // 789 obf: e.dit.b
    static #field_8093: {
        // 789 obf: e._lja
        indexReady: (arg0: unknown) => unknown;

        // 789 obf: e._lje
        groupReady: (arg0: unknown, arg1: number) => unknown;

        // 789 obf: e._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

        // 789 obf: e.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 789 obf: e.dit.a
    static #field_8094: unknown;

    // 789 obf: e.dit.c
    static #field_8095 = 0;

    // 789 obf: e.dit.g
    static #field_8096 = 0;

    // 789 obf: e.dit.e
    static #field_8097: BillboardRaw[] | null = null;

    private constructor() {}

    // 789 obf: e.dit._gmv
    static method_5684(): number {
        return BillboardRawLoader.#field_8095;
    }

    // 789 obf: e.dit._sdl
    static method_5767(): number {
        return BillboardRawLoader.#field_8096;
    }

    // 789 obf: e.dit._sdn
    static method_5768(): BillboardRaw[] | null {
        return BillboardRawLoader.#field_8097;
    }

    // 789 obf: e.dit._bg
    static init(
        arg0: {
            // 789 obf: e._lja
            indexReady: (arg0: unknown) => unknown;

            // 789 obf: e._lje
            groupReady: (arg0: unknown, arg1: number) => unknown;

            // 789 obf: e._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

            // 789 obf: e.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown
    ): void {
        BillboardRawLoader.#field_8093 = arg0;
        BillboardRawLoader.#field_8094 = arg1;
    }

    // 789 obf: e.dit._kb
    static destroy(): void {
        BillboardRawLoader.#field_8095 = 0;
        BillboardRawLoader.#field_8096 = 0;
        BillboardRawLoader.#field_8097 = null;
    }

    // 789 obf: e.dit._sdp
    static method_5769(arg0: number): BillboardRaw {
        return BillboardRawLoader.#field_8097![arg0];
    }

    // 789 obf: e.dit._qf
    static service(): boolean {
        if (!BillboardRawLoader.#field_8093.indexReady(BillboardRawLoader.#field_8094)) {
            return false;
        }
        if (BillboardRawLoader.#field_8097 === null) {
            const var1 = BillboardRawLoader.#field_8093.groupReady(BillboardRawLoader.#field_8094, 0);
            if (var1) {
                BillboardRawLoader.#field_8096 = BillboardRawLoader.#field_8093
                    .getIndex(BillboardRawLoader.#field_8094)
                    .getGroupFileArrayLength(0);
                BillboardRawLoader.#field_8097 = new Array<BillboardRaw>(BillboardRawLoader.#field_8096 + 1);
                for (let var2 = 0; var2 < BillboardRawLoader.#field_8096; var2++) {
                    const var3 = BillboardRawLoader.#field_8093.getFile(BillboardRawLoader.#field_8094, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        BillboardRawLoader.#field_8097[var2] = new (
                            BillboardRaw as (new (arg0: typeof var3) => BillboardRaw) & typeof BillboardRaw
                        )(var3);
                        BillboardRawLoader.#field_8095++;
                    }
                }
                return true;
            }
        }
        return false;
    }
}
