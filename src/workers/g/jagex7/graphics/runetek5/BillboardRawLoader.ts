import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { BillboardRaw } from './BillboardRaw';

// 783 obf: g.fju.d
// 783 obf: g.fju
export class BillboardRawLoader {
    // 783 obf: g.fju.b
    static #field_9253: {
        // 783 obf: g._lja
        indexReady: (arg0: unknown) => unknown;

        // 783 obf: g._lje
        groupReady: (arg0: unknown, arg1: number) => unknown;

        // 783 obf: g._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

        // 783 obf: g.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 783 obf: g.fju.a
    static #field_9254: unknown;

    // 783 obf: g.fju.c
    static #field_9255 = 0;

    // 783 obf: g.fju.g
    static #field_9256 = 0;

    // 783 obf: g.fju.e
    static #field_9257: BillboardRaw[] | null = null;

    private constructor() {}

    // 783 obf: g.fju._gmv
    static method_6557(): number {
        return BillboardRawLoader.#field_9255;
    }

    // 783 obf: g.fju._sdl
    static method_6558(): number {
        return BillboardRawLoader.#field_9256;
    }

    // 783 obf: g.fju._sdn
    static method_6559(): BillboardRaw[] | null {
        return BillboardRawLoader.#field_9257;
    }

    // 783 obf: g.fju._bg
    static init(
        arg0: {
            // 783 obf: g._lja
            indexReady: (arg0: unknown) => unknown;

            // 783 obf: g._lje
            groupReady: (arg0: unknown, arg1: number) => unknown;

            // 783 obf: g._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

            // 783 obf: g.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown
    ): void {
        BillboardRawLoader.#field_9253 = arg0;
        BillboardRawLoader.#field_9254 = arg1;
    }

    // 783 obf: g.fju._kb
    static destroy(): void {
        BillboardRawLoader.#field_9255 = 0;
        BillboardRawLoader.#field_9256 = 0;
        BillboardRawLoader.#field_9257 = null;
    }

    // 783 obf: g.fju._sdp
    static method_6560(arg0: number): BillboardRaw {
        return BillboardRawLoader.#field_9257![arg0];
    }

    // 783 obf: g.fju._qf
    static service(): boolean {
        if (!BillboardRawLoader.#field_9253.indexReady(BillboardRawLoader.#field_9254)) {
            return false;
        }
        if (BillboardRawLoader.#field_9257 === null) {
            const var1 = BillboardRawLoader.#field_9253.groupReady(BillboardRawLoader.#field_9254, 0);
            if (var1) {
                BillboardRawLoader.#field_9256 = BillboardRawLoader.#field_9253
                    .getIndex(BillboardRawLoader.#field_9254)
                    .getGroupFileArrayLength(0);
                BillboardRawLoader.#field_9257 = new Array<BillboardRaw>(BillboardRawLoader.#field_9256 + 1);
                for (let var2 = 0; var2 < BillboardRawLoader.#field_9256; var2++) {
                    const var3 = BillboardRawLoader.#field_9253.getFile(BillboardRawLoader.#field_9254, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        BillboardRawLoader.#field_9257[var2] = new (
                            BillboardRaw as (new (arg0: typeof var3) => BillboardRaw) & typeof BillboardRaw
                        )(var3);
                        BillboardRawLoader.#field_9255++;
                    }
                }
                return true;
            }
        }
        return false;
    }
}
