import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { BillboardRaw } from './BillboardRaw';

// 831 obf: d.dit.d
// 831 obf: d.dit
export class BillboardRawLoader {
    // 831 obf: d.dit.b
    static #field_8364: {
        // 831 obf: d._lja
        indexReady: (arg0: unknown) => unknown;

        // 831 obf: d._lje
        groupReady: (arg0: unknown, arg1: number) => unknown;

        // 831 obf: d._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

        // 831 obf: d.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 831 obf: d.dit.a
    static #field_8365: unknown;

    // 831 obf: d.dit.c
    static #field_8366 = 0;

    // 831 obf: d.dit.g
    static #field_8367 = 0;

    // 831 obf: d.dit.e
    static #field_8368: BillboardRaw[] | null = null;

    private constructor() {}

    // 831 obf: d.dit._gmv
    static method_5810(): number {
        return BillboardRawLoader.#field_8366;
    }

    // 831 obf: d.dit._sdl
    static method_5893(): number {
        return BillboardRawLoader.#field_8367;
    }

    // 831 obf: d.dit._sdn
    static method_5894(): BillboardRaw[] | null {
        return BillboardRawLoader.#field_8368;
    }

    // 831 obf: d.dit._bg
    static init(
        arg0: {
            // 831 obf: d._lja
            indexReady: (arg0: unknown) => unknown;

            // 831 obf: d._lje
            groupReady: (arg0: unknown, arg1: number) => unknown;

            // 831 obf: d._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

            // 831 obf: d.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown
    ): void {
        BillboardRawLoader.#field_8364 = arg0;
        BillboardRawLoader.#field_8365 = arg1;
    }

    // 831 obf: d.dit._kb
    static destroy(): void {
        BillboardRawLoader.#field_8366 = 0;
        BillboardRawLoader.#field_8367 = 0;
        BillboardRawLoader.#field_8368 = null;
    }

    // 831 obf: d.dit._sdp
    static method_5895(arg0: number): BillboardRaw {
        return BillboardRawLoader.#field_8368![arg0];
    }

    // 831 obf: d.dit._qf
    static service(): boolean {
        if (!BillboardRawLoader.#field_8364.indexReady(BillboardRawLoader.#field_8365)) {
            return false;
        }
        if (BillboardRawLoader.#field_8368 === null) {
            const var1 = BillboardRawLoader.#field_8364.groupReady(BillboardRawLoader.#field_8365, 0);
            if (var1) {
                BillboardRawLoader.#field_8367 = BillboardRawLoader.#field_8364
                    .getIndex(BillboardRawLoader.#field_8365)
                    .getGroupFileArrayLength(0);
                BillboardRawLoader.#field_8368 = new Array<BillboardRaw>(BillboardRawLoader.#field_8367 + 1);
                for (let var2 = 0; var2 < BillboardRawLoader.#field_8367; var2++) {
                    const var3 = BillboardRawLoader.#field_8364.getFile(BillboardRawLoader.#field_8365, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        BillboardRawLoader.#field_8368[var2] = new (
                            BillboardRaw as (new (arg0: typeof var3) => BillboardRaw) & typeof BillboardRaw
                        )(var3);
                        BillboardRawLoader.#field_8366++;
                    }
                }
                return true;
            }
        }
        return false;
    }
}
