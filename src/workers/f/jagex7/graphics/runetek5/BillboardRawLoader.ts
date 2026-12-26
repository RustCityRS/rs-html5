import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { BillboardRaw } from './BillboardRaw';

// 831 obf: f.fju.d
// 831 obf: f.fju
export class BillboardRawLoader {
    // 831 obf: f.fju.b
    static #field_9636: {
        // 831 obf: f._lja
        indexReady: (arg0: unknown) => unknown;

        // 831 obf: f._lje
        groupReady: (arg0: unknown, arg1: number) => unknown;

        // 831 obf: f._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

        // 831 obf: f.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 831 obf: f.fju.a
    static #field_9637: unknown;

    // 831 obf: f.fju.c
    static #field_9638 = 0;

    // 831 obf: f.fju.g
    static #field_9639 = 0;

    // 831 obf: f.fju.e
    static #field_9640: BillboardRaw[] | null = null;

    private constructor() {}

    // 831 obf: f.fju._gmv
    static method_6772(): number {
        return BillboardRawLoader.#field_9638;
    }

    // 831 obf: f.fju._sdl
    static method_6773(): number {
        return BillboardRawLoader.#field_9639;
    }

    // 831 obf: f.fju._sdn
    static method_6774(): BillboardRaw[] | null {
        return BillboardRawLoader.#field_9640;
    }

    // 831 obf: f.fju._bg
    static init(
        arg0: {
            // 831 obf: f._lja
            indexReady: (arg0: unknown) => unknown;

            // 831 obf: f._lje
            groupReady: (arg0: unknown, arg1: number) => unknown;

            // 831 obf: f._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

            // 831 obf: f.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown
    ): void {
        BillboardRawLoader.#field_9636 = arg0;
        BillboardRawLoader.#field_9637 = arg1;
    }

    // 831 obf: f.fju._kb
    static destroy(): void {
        BillboardRawLoader.#field_9638 = 0;
        BillboardRawLoader.#field_9639 = 0;
        BillboardRawLoader.#field_9640 = null;
    }

    // 831 obf: f.fju._sdp
    static method_6775(arg0: number): BillboardRaw {
        return BillboardRawLoader.#field_9640![arg0];
    }

    // 831 obf: f.fju._qf
    static service(): boolean {
        if (!BillboardRawLoader.#field_9636.indexReady(BillboardRawLoader.#field_9637)) {
            return false;
        }
        if (BillboardRawLoader.#field_9640 === null) {
            const var1 = BillboardRawLoader.#field_9636.groupReady(BillboardRawLoader.#field_9637, 0);
            if (var1) {
                BillboardRawLoader.#field_9639 = BillboardRawLoader.#field_9636
                    .getIndex(BillboardRawLoader.#field_9637)
                    .getGroupFileArrayLength(0);
                BillboardRawLoader.#field_9640 = new Array<BillboardRaw>(BillboardRawLoader.#field_9639 + 1);
                for (let var2 = 0; var2 < BillboardRawLoader.#field_9639; var2++) {
                    const var3 = BillboardRawLoader.#field_9636.getFile(BillboardRawLoader.#field_9637, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        BillboardRawLoader.#field_9640[var2] = new (
                            BillboardRaw as (new (arg0: typeof var3) => BillboardRaw) & typeof BillboardRaw
                        )(var3);
                        BillboardRawLoader.#field_9638++;
                    }
                }
                return true;
            }
        }
        return false;
    }
}
