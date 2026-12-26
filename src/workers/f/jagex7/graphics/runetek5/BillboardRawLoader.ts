import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { BillboardRaw } from './BillboardRaw';

// 789 obf: f.fju.d
// 789 obf: f.fju
export class BillboardRawLoader {
    // 789 obf: f.fju.b
    static #field_9364: {
        // 789 obf: f._lja
        indexReady: (arg0: unknown) => unknown;

        // 789 obf: f._lje
        groupReady: (arg0: unknown, arg1: number) => unknown;

        // 789 obf: f._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

        // 789 obf: f.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 789 obf: f.fju.a
    static #field_9365: unknown;

    // 789 obf: f.fju.c
    static #field_9366 = 0;

    // 789 obf: f.fju.g
    static #field_9367 = 0;

    // 789 obf: f.fju.e
    static #field_9368: BillboardRaw[] | null = null;

    private constructor() {}

    // 789 obf: f.fju._gmv
    static method_6641(): number {
        return BillboardRawLoader.#field_9366;
    }

    // 789 obf: f.fju._sdl
    static method_6642(): number {
        return BillboardRawLoader.#field_9367;
    }

    // 789 obf: f.fju._sdn
    static method_6643(): BillboardRaw[] | null {
        return BillboardRawLoader.#field_9368;
    }

    // 789 obf: f.fju._bg
    static init(
        arg0: {
            // 789 obf: f._lja
            indexReady: (arg0: unknown) => unknown;

            // 789 obf: f._lje
            groupReady: (arg0: unknown, arg1: number) => unknown;

            // 789 obf: f._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

            // 789 obf: f.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown
    ): void {
        BillboardRawLoader.#field_9364 = arg0;
        BillboardRawLoader.#field_9365 = arg1;
    }

    // 789 obf: f.fju._kb
    static destroy(): void {
        BillboardRawLoader.#field_9366 = 0;
        BillboardRawLoader.#field_9367 = 0;
        BillboardRawLoader.#field_9368 = null;
    }

    // 789 obf: f.fju._sdp
    static method_6644(arg0: number): BillboardRaw {
        return BillboardRawLoader.#field_9368![arg0];
    }

    // 789 obf: f.fju._qf
    static service(): boolean {
        if (!BillboardRawLoader.#field_9364.indexReady(BillboardRawLoader.#field_9365)) {
            return false;
        }
        if (BillboardRawLoader.#field_9368 === null) {
            const var1 = BillboardRawLoader.#field_9364.groupReady(BillboardRawLoader.#field_9365, 0);
            if (var1) {
                BillboardRawLoader.#field_9367 = BillboardRawLoader.#field_9364
                    .getIndex(BillboardRawLoader.#field_9365)
                    .getGroupFileArrayLength(0);
                BillboardRawLoader.#field_9368 = new Array<BillboardRaw>(BillboardRawLoader.#field_9367 + 1);
                for (let var2 = 0; var2 < BillboardRawLoader.#field_9367; var2++) {
                    const var3 = BillboardRawLoader.#field_9364.getFile(BillboardRawLoader.#field_9365, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        BillboardRawLoader.#field_9368[var2] = new (
                            BillboardRaw as (new (arg0: typeof var3) => BillboardRaw) & typeof BillboardRaw
                        )(var3);
                        BillboardRawLoader.#field_9366++;
                    }
                }
                return true;
            }
        }
        return false;
    }
}
