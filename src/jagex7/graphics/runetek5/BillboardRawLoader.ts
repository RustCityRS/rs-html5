import type { Packet } from '../../bytepacking/Packet';
import type { Js5ArchiveSettings } from '../../js5/Js5ArchiveSettings';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { BillboardRaw } from './BillboardRaw';

// 858 obf: bootstrap.hk.a
// 858 obf: bootstrap.hk
export class BillboardRawLoader {
    // 858 obf: bootstrap.hk.d
    static #field_2629: {
        // 858 obf: bootstrap._ubg
        indexReady: (arg0: Js5ArchiveSettings | undefined) => boolean;

        // 858 obf: bootstrap._ubm
        groupReady: (arg0: Js5ArchiveSettings, arg1: number) => boolean | undefined;

        // 858 obf: bootstrap._qia
        getIndex: (arg0: Js5ArchiveSettings) => { getGroupFileArrayLength: (arg0: number) => number };

        // 858 obf: bootstrap.getFile
        getFile: (arg0: Js5ArchiveSettings, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
    };

    // 858 obf: bootstrap.hk.g
    static #field_2630: Js5ArchiveSettings;

    // 858 obf: bootstrap.hk.c
    static #field_2631 = 0;

    // 858 obf: bootstrap.hk.e
    static #field_2632 = 0;

    // 858 obf: bootstrap.hk.b
    static #field_2633: BillboardRaw[] | null = null;

    private constructor() {}

    // 858 obf: bootstrap.hk._fyj
    static method_93(): number {
        return BillboardRawLoader.#field_2631;
    }

    // 858 obf: bootstrap.hk._lup
    static method_94(): number {
        return BillboardRawLoader.#field_2632;
    }

    // 858 obf: bootstrap.hk._lur
    static method_95(): BillboardRaw[] | null {
        return BillboardRawLoader.#field_2633;
    }

    // 858 obf: bootstrap.hk._bf
    static method_7(
        arg0: {
            // 858 obf: bootstrap._ubg
            indexReady: (arg0: Js5ArchiveSettings | undefined) => boolean;

            // 858 obf: bootstrap._ubm
            groupReady: (arg0: Js5ArchiveSettings, arg1: number) => boolean | undefined;

            // 858 obf: bootstrap._qia
            getIndex: (arg0: Js5ArchiveSettings) => { getGroupFileArrayLength: (arg0: number) => number };

            // 858 obf: bootstrap.getFile
            getFile: (arg0: Js5ArchiveSettings, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
        },
        arg1: Js5ArchiveSettings
    ): void {
        BillboardRawLoader.#field_2629 = arg0;
        BillboardRawLoader.#field_2630 = arg1;
    }

    // 858 obf: bootstrap.hk._iv
    static destroy(): void {
        BillboardRawLoader.#field_2631 = 0;
        BillboardRawLoader.#field_2632 = 0;
        BillboardRawLoader.#field_2633 = null;
    }

    // 858 obf: bootstrap.hk._lus
    static method_96(arg0: number): BillboardRaw {
        return BillboardRawLoader.#field_2633![arg0];
    }

    // 858 obf: bootstrap.hk._pk
    static service(): boolean {
        if (!BillboardRawLoader.#field_2629.indexReady(BillboardRawLoader.#field_2630)) {
            return false;
        }
        if (BillboardRawLoader.#field_2633 === null) {
            const var1 = BillboardRawLoader.#field_2629.groupReady(BillboardRawLoader.#field_2630, 0);
            if (var1) {
                BillboardRawLoader.#field_2632 = BillboardRawLoader.#field_2629
                    .getIndex(BillboardRawLoader.#field_2630)
                    .getGroupFileArrayLength(0);
                BillboardRawLoader.#field_2633 = new Array<BillboardRaw>(BillboardRawLoader.#field_2632 + 1);
                for (let var2 = 0; var2 < BillboardRawLoader.#field_2632; var2++) {
                    const var3 = BillboardRawLoader.#field_2629.getFile(BillboardRawLoader.#field_2630, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        BillboardRawLoader.#field_2633[var2] = new (
                            BillboardRaw as (new (arg0: typeof var3) => BillboardRaw) & typeof BillboardRaw
                        )(var3);
                        BillboardRawLoader.#field_2631++;
                    }
                }
                return true;
            }
        }
        return false;
    }
}
