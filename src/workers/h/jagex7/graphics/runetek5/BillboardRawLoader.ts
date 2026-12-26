import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { BillboardRaw } from './BillboardRaw';

// 855 obf: h.fju.d
// 855 obf: h.fju
export class BillboardRawLoader {
    // 855 obf: h.fju.b
    static #field_9566: {
        // 855 obf: h._lja
        indexReady: (arg0: unknown) => unknown;

        // 855 obf: h._lje
        groupReady: (arg0: unknown, arg1: number) => unknown;

        // 855 obf: h._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

        // 855 obf: h.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 855 obf: h.fju.a
    static #field_9567: unknown;

    // 855 obf: h.fju.c
    static #field_9568 = 0;

    // 855 obf: h.fju.g
    static #field_9569 = 0;

    // 855 obf: h.fju.e
    static #field_9570: BillboardRaw[] | null = null;

    private constructor() {}

    // 855 obf: h.fju._gmv
    static method_6785(): number {
        return BillboardRawLoader.#field_9568;
    }

    // 855 obf: h.fju._sdl
    static method_6786(): number {
        return BillboardRawLoader.#field_9569;
    }

    // 855 obf: h.fju._sdn
    static method_6787(): BillboardRaw[] | null {
        return BillboardRawLoader.#field_9570;
    }

    // 855 obf: h.fju._bg
    static init(
        arg0: {
            // 855 obf: h._lja
            indexReady: (arg0: unknown) => unknown;

            // 855 obf: h._lje
            groupReady: (arg0: unknown, arg1: number) => unknown;

            // 855 obf: h._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

            // 855 obf: h.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown
    ): void {
        BillboardRawLoader.#field_9566 = arg0;
        BillboardRawLoader.#field_9567 = arg1;
    }

    // 855 obf: h.fju._kb
    static destroy(): void {
        BillboardRawLoader.#field_9568 = 0;
        BillboardRawLoader.#field_9569 = 0;
        BillboardRawLoader.#field_9570 = null;
    }

    // 855 obf: h.fju._sdp
    static method_6788(arg0: number): BillboardRaw {
        return BillboardRawLoader.#field_9570![arg0];
    }

    // 855 obf: h.fju._qf
    static service(): boolean {
        if (!BillboardRawLoader.#field_9566.indexReady(BillboardRawLoader.#field_9567)) {
            return false;
        }
        if (BillboardRawLoader.#field_9570 === null) {
            const var1 = BillboardRawLoader.#field_9566.groupReady(BillboardRawLoader.#field_9567, 0);
            if (var1) {
                BillboardRawLoader.#field_9569 = BillboardRawLoader.#field_9566
                    .getIndex(BillboardRawLoader.#field_9567)
                    .getGroupFileArrayLength(0);
                BillboardRawLoader.#field_9570 = new Array<BillboardRaw>(BillboardRawLoader.#field_9569 + 1);
                for (let var2 = 0; var2 < BillboardRawLoader.#field_9569; var2++) {
                    const var3 = BillboardRawLoader.#field_9566.getFile(BillboardRawLoader.#field_9567, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        BillboardRawLoader.#field_9570[var2] = new (
                            BillboardRaw as (new (arg0: typeof var3) => BillboardRaw) & typeof BillboardRaw
                        )(var3);
                        BillboardRawLoader.#field_9568++;
                    }
                }
                return true;
            }
        }
        return false;
    }
}
