import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { BillboardRaw } from './BillboardRaw';

// 854 obf: f.dit.d
// 854 obf: f.dit
export class BillboardRawLoader {
    // 854 obf: f.dit.b
    static #field_8300: {
        // 854 obf: f._lja
        indexReady: (arg0: unknown) => unknown;

        // 854 obf: f._lje
        groupReady: (arg0: unknown, arg1: number) => unknown;

        // 854 obf: f._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

        // 854 obf: f.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 854 obf: f.dit.a
    static #field_8301: unknown;

    // 854 obf: f.dit.c
    static #field_8302 = 0;

    // 854 obf: f.dit.g
    static #field_8303 = 0;

    // 854 obf: f.dit.e
    static #field_8304: BillboardRaw[] | null = null;

    private constructor() {}

    // 854 obf: f.dit._gmv
    static method_5825(): number {
        return BillboardRawLoader.#field_8302;
    }

    // 854 obf: f.dit._sdl
    static method_5904(): number {
        return BillboardRawLoader.#field_8303;
    }

    // 854 obf: f.dit._sdn
    static method_5905(): BillboardRaw[] | null {
        return BillboardRawLoader.#field_8304;
    }

    // 854 obf: f.dit._bg
    static init(
        arg0: {
            // 854 obf: f._lja
            indexReady: (arg0: unknown) => unknown;

            // 854 obf: f._lje
            groupReady: (arg0: unknown, arg1: number) => unknown;

            // 854 obf: f._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

            // 854 obf: f.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown
    ): void {
        BillboardRawLoader.#field_8300 = arg0;
        BillboardRawLoader.#field_8301 = arg1;
    }

    // 854 obf: f.dit._kb
    static destroy(): void {
        BillboardRawLoader.#field_8302 = 0;
        BillboardRawLoader.#field_8303 = 0;
        BillboardRawLoader.#field_8304 = null;
    }

    // 854 obf: f.dit._sdp
    static method_5906(arg0: number): BillboardRaw {
        return BillboardRawLoader.#field_8304![arg0];
    }

    // 854 obf: f.dit._qf
    static service(): boolean {
        if (!BillboardRawLoader.#field_8300.indexReady(BillboardRawLoader.#field_8301)) {
            return false;
        }
        if (BillboardRawLoader.#field_8304 === null) {
            const var1 = BillboardRawLoader.#field_8300.groupReady(BillboardRawLoader.#field_8301, 0);
            if (var1) {
                BillboardRawLoader.#field_8303 = BillboardRawLoader.#field_8300
                    .getIndex(BillboardRawLoader.#field_8301)
                    .getGroupFileArrayLength(0);
                BillboardRawLoader.#field_8304 = new Array<BillboardRaw>(BillboardRawLoader.#field_8303 + 1);
                for (let var2 = 0; var2 < BillboardRawLoader.#field_8303; var2++) {
                    const var3 = BillboardRawLoader.#field_8300.getFile(BillboardRawLoader.#field_8301, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        BillboardRawLoader.#field_8304[var2] = new (
                            BillboardRaw as (new (arg0: typeof var3) => BillboardRaw) & typeof BillboardRaw
                        )(var3);
                        BillboardRawLoader.#field_8302++;
                    }
                }
                return true;
            }
        }
        return false;
    }
}
