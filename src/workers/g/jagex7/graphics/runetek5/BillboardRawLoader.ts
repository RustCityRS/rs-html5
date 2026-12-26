import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { BillboardRaw } from './BillboardRaw';

// 854 obf: g.fju.d
// 854 obf: g.fju
export class BillboardRawLoader {
    // 854 obf: g.fju.b
    static #field_9572: {
        // 854 obf: g._lja
        indexReady: (arg0: unknown) => unknown;

        // 854 obf: g._lje
        groupReady: (arg0: unknown, arg1: number) => unknown;

        // 854 obf: g._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

        // 854 obf: g.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 854 obf: g.fju.a
    static #field_9573: unknown;

    // 854 obf: g.fju.c
    static #field_9574 = 0;

    // 854 obf: g.fju.g
    static #field_9575 = 0;

    // 854 obf: g.fju.e
    static #field_9576: BillboardRaw[] | null = null;

    private constructor() {}

    // 854 obf: g.fju._gmv
    static method_6780(): number {
        return BillboardRawLoader.#field_9574;
    }

    // 854 obf: g.fju._sdl
    static method_6781(): number {
        return BillboardRawLoader.#field_9575;
    }

    // 854 obf: g.fju._sdn
    static method_6782(): BillboardRaw[] | null {
        return BillboardRawLoader.#field_9576;
    }

    // 854 obf: g.fju._bg
    static init(
        arg0: {
            // 854 obf: g._lja
            indexReady: (arg0: unknown) => unknown;

            // 854 obf: g._lje
            groupReady: (arg0: unknown, arg1: number) => unknown;

            // 854 obf: g._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

            // 854 obf: g.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown
    ): void {
        BillboardRawLoader.#field_9572 = arg0;
        BillboardRawLoader.#field_9573 = arg1;
    }

    // 854 obf: g.fju._kb
    static destroy(): void {
        BillboardRawLoader.#field_9574 = 0;
        BillboardRawLoader.#field_9575 = 0;
        BillboardRawLoader.#field_9576 = null;
    }

    // 854 obf: g.fju._sdp
    static method_6783(arg0: number): BillboardRaw {
        return BillboardRawLoader.#field_9576![arg0];
    }

    // 854 obf: g.fju._qf
    static service(): boolean {
        if (!BillboardRawLoader.#field_9572.indexReady(BillboardRawLoader.#field_9573)) {
            return false;
        }
        if (BillboardRawLoader.#field_9576 === null) {
            const var1 = BillboardRawLoader.#field_9572.groupReady(BillboardRawLoader.#field_9573, 0);
            if (var1) {
                BillboardRawLoader.#field_9575 = BillboardRawLoader.#field_9572
                    .getIndex(BillboardRawLoader.#field_9573)
                    .getGroupFileArrayLength(0);
                BillboardRawLoader.#field_9576 = new Array<BillboardRaw>(BillboardRawLoader.#field_9575 + 1);
                for (let var2 = 0; var2 < BillboardRawLoader.#field_9575; var2++) {
                    const var3 = BillboardRawLoader.#field_9572.getFile(BillboardRawLoader.#field_9573, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        BillboardRawLoader.#field_9576[var2] = new (
                            BillboardRaw as (new (arg0: typeof var3) => BillboardRaw) & typeof BillboardRaw
                        )(var3);
                        BillboardRawLoader.#field_9574++;
                    }
                }
                return true;
            }
        }
        return false;
    }
}
