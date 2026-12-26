import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { BillboardRaw } from './BillboardRaw';

// 858 obf: g.fju.d
// 858 obf: g.fju
export class BillboardRawLoader {
    // 858 obf: g.fju.b
    static #field_7850: {
        // 858 obf: g._lja
        indexReady: (arg0: unknown) => unknown;

        // 858 obf: g._lje
        groupReady: (arg0: unknown, arg1: number) => unknown;

        // 858 obf: g._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

        // 858 obf: g.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 858 obf: g.fju.a
    static #field_7851: unknown;

    // 858 obf: g.fju.c
    static #field_7852 = 0;

    // 858 obf: g.fju.g
    static #field_7853 = 0;

    // 858 obf: g.fju.e
    static #field_7854: BillboardRaw[] | null = null;

    private constructor() {}

    // 858 obf: g.fju._gmv
    static method_5597(): number {
        return BillboardRawLoader.#field_7852;
    }

    // 858 obf: g.fju._sdl
    static method_5598(): number {
        return BillboardRawLoader.#field_7853;
    }

    // 858 obf: g.fju._sdn
    static method_5599(): BillboardRaw[] | null {
        return BillboardRawLoader.#field_7854;
    }

    // 858 obf: g.fju._bg
    static init(
        arg0: {
            // 858 obf: g._lja
            indexReady: (arg0: unknown) => unknown;

            // 858 obf: g._lje
            groupReady: (arg0: unknown, arg1: number) => unknown;

            // 858 obf: g._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

            // 858 obf: g.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown
    ): void {
        BillboardRawLoader.#field_7850 = arg0;
        BillboardRawLoader.#field_7851 = arg1;
    }

    // 858 obf: g.fju._kb
    static destroy(): void {
        BillboardRawLoader.#field_7852 = 0;
        BillboardRawLoader.#field_7853 = 0;
        BillboardRawLoader.#field_7854 = null;
    }

    // 858 obf: g.fju._sdp
    static method_5600(arg0: number): BillboardRaw {
        return BillboardRawLoader.#field_7854![arg0];
    }

    // 858 obf: g.fju._qf
    static service(): boolean {
        if (!BillboardRawLoader.#field_7850.indexReady(BillboardRawLoader.#field_7851)) {
            return false;
        }
        if (BillboardRawLoader.#field_7854 === null) {
            const var1 = BillboardRawLoader.#field_7850.groupReady(BillboardRawLoader.#field_7851, 0);
            if (var1) {
                BillboardRawLoader.#field_7853 = BillboardRawLoader.#field_7850
                    .getIndex(BillboardRawLoader.#field_7851)
                    .getGroupFileArrayLength(0);
                BillboardRawLoader.#field_7854 = new Array<BillboardRaw>(BillboardRawLoader.#field_7853 + 1);
                for (let var2 = 0; var2 < BillboardRawLoader.#field_7853; var2++) {
                    const var3 = BillboardRawLoader.#field_7850.getFile(BillboardRawLoader.#field_7851, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        BillboardRawLoader.#field_7854[var2] = new (
                            BillboardRaw as (new (arg0: typeof var3) => BillboardRaw) & typeof BillboardRaw
                        )(var3);
                        BillboardRawLoader.#field_7852++;
                    }
                }
                return true;
            }
        }
        return false;
    }
}
