import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { BillboardRaw } from './BillboardRaw';

// 858 obf: f.dit.d
// 858 obf: f.dit
export class BillboardRawLoader {
    // 858 obf: f.dit.b
    static #field_6576: {
        // 858 obf: f._lja
        indexReady: (arg0: unknown) => unknown;

        // 858 obf: f._lje
        groupReady: (arg0: unknown, arg1: number) => unknown;

        // 858 obf: f._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

        // 858 obf: f.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 858 obf: f.dit.a
    static #field_6577: unknown;

    // 858 obf: f.dit.c
    static #field_6578 = 0;

    // 858 obf: f.dit.g
    static #field_6579 = 0;

    // 858 obf: f.dit.e
    static #field_6580: BillboardRaw[] | null = null;

    private constructor() {}

    // 858 obf: f.dit._gmv
    static method_4634(): number {
        return BillboardRawLoader.#field_6578;
    }

    // 858 obf: f.dit._sdl
    static method_4717(): number {
        return BillboardRawLoader.#field_6579;
    }

    // 858 obf: f.dit._sdn
    static method_4718(): BillboardRaw[] | null {
        return BillboardRawLoader.#field_6580;
    }

    // 858 obf: f.dit._bg
    static init(
        arg0: {
            // 858 obf: f._lja
            indexReady: (arg0: unknown) => unknown;

            // 858 obf: f._lje
            groupReady: (arg0: unknown, arg1: number) => unknown;

            // 858 obf: f._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

            // 858 obf: f.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown
    ): void {
        BillboardRawLoader.#field_6576 = arg0;
        BillboardRawLoader.#field_6577 = arg1;
    }

    // 858 obf: f.dit._kb
    static destroy(): void {
        BillboardRawLoader.#field_6578 = 0;
        BillboardRawLoader.#field_6579 = 0;
        BillboardRawLoader.#field_6580 = null;
    }

    // 858 obf: f.dit._sdp
    static method_4719(arg0: number): BillboardRaw {
        return BillboardRawLoader.#field_6580![arg0];
    }

    // 858 obf: f.dit._qf
    static service(): boolean {
        if (!BillboardRawLoader.#field_6576.indexReady(BillboardRawLoader.#field_6577)) {
            return false;
        }
        if (BillboardRawLoader.#field_6580 === null) {
            const var1 = BillboardRawLoader.#field_6576.groupReady(BillboardRawLoader.#field_6577, 0);
            if (var1) {
                BillboardRawLoader.#field_6579 = BillboardRawLoader.#field_6576
                    .getIndex(BillboardRawLoader.#field_6577)
                    .getGroupFileArrayLength(0);
                BillboardRawLoader.#field_6580 = new Array<BillboardRaw>(BillboardRawLoader.#field_6579 + 1);
                for (let var2 = 0; var2 < BillboardRawLoader.#field_6579; var2++) {
                    const var3 = BillboardRawLoader.#field_6576.getFile(BillboardRawLoader.#field_6577, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        BillboardRawLoader.#field_6580[var2] = new (
                            BillboardRaw as (new (arg0: typeof var3) => BillboardRaw) & typeof BillboardRaw
                        )(var3);
                        BillboardRawLoader.#field_6578++;
                    }
                }
                return true;
            }
        }
        return false;
    }
}
