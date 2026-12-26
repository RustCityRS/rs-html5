import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { BillboardRaw } from './BillboardRaw';

// 822 obf: g.fju.d
// 822 obf: g.fju
export class BillboardRawLoader {
    // 822 obf: g.fju.b
    static #field_9593: {
        // 822 obf: g._lja
        indexReady: (arg0: unknown) => unknown;

        // 822 obf: g._lje
        groupReady: (arg0: unknown, arg1: number) => unknown;

        // 822 obf: g._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

        // 822 obf: g.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 822 obf: g.fju.a
    static #field_9594: unknown;

    // 822 obf: g.fju.c
    static #field_9595 = 0;

    // 822 obf: g.fju.g
    static #field_9596 = 0;

    // 822 obf: g.fju.e
    static #field_9597: BillboardRaw[] | null = null;

    private constructor() {}

    // 822 obf: g.fju._gmv
    static method_6796(): number {
        return BillboardRawLoader.#field_9595;
    }

    // 822 obf: g.fju._sdl
    static method_6797(): number {
        return BillboardRawLoader.#field_9596;
    }

    // 822 obf: g.fju._sdn
    static method_6798(): BillboardRaw[] | null {
        return BillboardRawLoader.#field_9597;
    }

    // 822 obf: g.fju._bg
    static init(
        arg0: {
            // 822 obf: g._lja
            indexReady: (arg0: unknown) => unknown;

            // 822 obf: g._lje
            groupReady: (arg0: unknown, arg1: number) => unknown;

            // 822 obf: g._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

            // 822 obf: g.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown
    ): void {
        BillboardRawLoader.#field_9593 = arg0;
        BillboardRawLoader.#field_9594 = arg1;
    }

    // 822 obf: g.fju._kb
    static destroy(): void {
        BillboardRawLoader.#field_9595 = 0;
        BillboardRawLoader.#field_9596 = 0;
        BillboardRawLoader.#field_9597 = null;
    }

    // 822 obf: g.fju._sdp
    static method_6799(arg0: number): BillboardRaw {
        return BillboardRawLoader.#field_9597![arg0];
    }

    // 822 obf: g.fju._qf
    static service(): boolean {
        if (!BillboardRawLoader.#field_9593.indexReady(BillboardRawLoader.#field_9594)) {
            return false;
        }
        if (BillboardRawLoader.#field_9597 === null) {
            const var1 = BillboardRawLoader.#field_9593.groupReady(BillboardRawLoader.#field_9594, 0);
            if (var1) {
                BillboardRawLoader.#field_9596 = BillboardRawLoader.#field_9593
                    .getIndex(BillboardRawLoader.#field_9594)
                    .getGroupFileArrayLength(0);
                BillboardRawLoader.#field_9597 = new Array<BillboardRaw>(BillboardRawLoader.#field_9596 + 1);
                for (let var2 = 0; var2 < BillboardRawLoader.#field_9596; var2++) {
                    const var3 = BillboardRawLoader.#field_9593.getFile(BillboardRawLoader.#field_9594, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        BillboardRawLoader.#field_9597[var2] = new (
                            BillboardRaw as (new (arg0: typeof var3) => BillboardRaw) & typeof BillboardRaw
                        )(var3);
                        BillboardRawLoader.#field_9595++;
                    }
                }
                return true;
            }
        }
        return false;
    }
}
