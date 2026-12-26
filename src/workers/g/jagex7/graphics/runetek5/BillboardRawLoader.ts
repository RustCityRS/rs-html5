import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { BillboardRaw } from './BillboardRaw';

// 780 obf: g.fju.d
// 780 obf: g.fju
export class BillboardRawLoader {
    // 780 obf: g.fju.b
    static #field_9224: {
        // 780 obf: g._lja
        indexReady: (arg0: unknown) => unknown;

        // 780 obf: g._lje
        groupReady: (arg0: unknown, arg1: number) => unknown;

        // 780 obf: g._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

        // 780 obf: g.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 780 obf: g.fju.a
    static #field_9225: unknown;

    // 780 obf: g.fju.c
    static #field_9226 = 0;

    // 780 obf: g.fju.g
    static #field_9227 = 0;

    // 780 obf: g.fju.e
    static #field_9228: BillboardRaw[] | null = null;

    private constructor() {}

    // 780 obf: g.fju._gmv
    static method_6530(): number {
        return BillboardRawLoader.#field_9226;
    }

    // 780 obf: g.fju._sdl
    static method_6531(): number {
        return BillboardRawLoader.#field_9227;
    }

    // 780 obf: g.fju._sdn
    static method_6532(): BillboardRaw[] | null {
        return BillboardRawLoader.#field_9228;
    }

    // 780 obf: g.fju._bg
    static init(
        arg0: {
            // 780 obf: g._lja
            indexReady: (arg0: unknown) => unknown;

            // 780 obf: g._lje
            groupReady: (arg0: unknown, arg1: number) => unknown;

            // 780 obf: g._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

            // 780 obf: g.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown
    ): void {
        BillboardRawLoader.#field_9224 = arg0;
        BillboardRawLoader.#field_9225 = arg1;
    }

    // 780 obf: g.fju._kb
    static destroy(): void {
        BillboardRawLoader.#field_9226 = 0;
        BillboardRawLoader.#field_9227 = 0;
        BillboardRawLoader.#field_9228 = null;
    }

    // 780 obf: g.fju._sdp
    static method_6533(arg0: number): BillboardRaw {
        return BillboardRawLoader.#field_9228![arg0];
    }

    // 780 obf: g.fju._qf
    static service(): boolean {
        if (!BillboardRawLoader.#field_9224.indexReady(BillboardRawLoader.#field_9225)) {
            return false;
        }
        if (BillboardRawLoader.#field_9228 === null) {
            const var1 = BillboardRawLoader.#field_9224.groupReady(BillboardRawLoader.#field_9225, 0);
            if (var1) {
                BillboardRawLoader.#field_9227 = BillboardRawLoader.#field_9224
                    .getIndex(BillboardRawLoader.#field_9225)
                    .getGroupFileArrayLength(0);
                BillboardRawLoader.#field_9228 = new Array<BillboardRaw>(BillboardRawLoader.#field_9227 + 1);
                for (let var2 = 0; var2 < BillboardRawLoader.#field_9227; var2++) {
                    const var3 = BillboardRawLoader.#field_9224.getFile(BillboardRawLoader.#field_9225, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        BillboardRawLoader.#field_9228[var2] = new (
                            BillboardRaw as (new (arg0: typeof var3) => BillboardRaw) & typeof BillboardRaw
                        )(var3);
                        BillboardRawLoader.#field_9226++;
                    }
                }
                return true;
            }
        }
        return false;
    }
}
