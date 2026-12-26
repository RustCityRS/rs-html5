import type { Packet } from '../../bytepacking/Packet';
import type { Js5ArchiveSettings } from '../../js5/Js5ArchiveSettings';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { MaterialRaw } from './MaterialRaw';

// 858 obf: bootstrap.zs.e
// 858 obf: bootstrap.zs
export class MaterialRawLoader {
    // 858 obf: bootstrap.zs.g
    static #field_2706: {
        // 858 obf: bootstrap._ubg
        indexReady: (arg0: Js5ArchiveSettings | undefined) => boolean;

        // 858 obf: bootstrap._ubm
        groupReady: (arg0: Js5ArchiveSettings, arg1: number) => boolean | undefined;

        // 858 obf: bootstrap._qia
        getIndex: (arg0: Js5ArchiveSettings) => { getGroupFileArrayLength: (arg0: number) => number };

        // 858 obf: bootstrap.getFile
        getFile: (arg0: Js5ArchiveSettings, arg1: number, arg2: number, arg3: number) => Packet | null | undefined;
    };

    // 858 obf: bootstrap.zs.d
    static #field_2707: Js5ArchiveSettings;

    // 858 obf: bootstrap.zs.i
    static readonly #field_2708 = 65535;

    // 858 obf: bootstrap.zs.h
    static #field_2709 = 0;

    // 858 obf: bootstrap.zs.c
    static #field_2710 = 0;

    // 858 obf: bootstrap.zs.a
    static #field_2711: MaterialRaw[] | null = null;

    // 858 obf: bootstrap.zs.b
    static #field_2712: MaterialRaw | null = null;

    private constructor() {}

    // 858 obf: bootstrap.zs._uby
    static getMaterialCount(): number {
        return MaterialRawLoader.#field_2709;
    }

    // 858 obf: bootstrap.zs._uca
    static getMaterialArrayLength(): number {
        return MaterialRawLoader.#field_2710;
    }

    // 858 obf: bootstrap.zs._bf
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
        MaterialRawLoader.#field_2706 = arg0;
        MaterialRawLoader.#field_2707 = arg1;
    }

    // 858 obf: bootstrap.zs._iv
    static destroy(): void {
        MaterialRawLoader.#field_2709 = 0;
        MaterialRawLoader.#field_2710 = 0;
        MaterialRawLoader.#field_2711 = null;
        MaterialRawLoader.#field_2712 = null;
    }

    // 858 obf: bootstrap.zs._ucb
    static getMaterialRaws(): MaterialRaw[] | null {
        return MaterialRawLoader.#field_2711;
    }

    // 858 obf: bootstrap.zs._ucc
    static getNullMaterialRaw(): MaterialRaw | null {
        return MaterialRawLoader.#field_2712;
    }

    // 858 obf: bootstrap.zs._pk
    static service(): boolean {
        if (!MaterialRawLoader.#field_2706.indexReady(MaterialRawLoader.#field_2707)) {
            return false;
        }
        if (MaterialRawLoader.#field_2711 === null) {
            const var1 = MaterialRawLoader.#field_2706.groupReady(MaterialRawLoader.#field_2707, 0);
            if (var1) {
                MaterialRawLoader.#field_2710 = MaterialRawLoader.#field_2706
                    .getIndex(MaterialRawLoader.#field_2707)
                    .getGroupFileArrayLength(0);
                MaterialRawLoader.#field_2711 = new Array<MaterialRaw>(MaterialRawLoader.#field_2710 + 1);
                for (let var2 = 0; var2 < MaterialRawLoader.#field_2710; var2++) {
                    const var3 = MaterialRawLoader.#field_2706.getFile(MaterialRawLoader.#field_2707, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        MaterialRawLoader.#field_2711[var2] = new MaterialRaw(var2, var3);
                        MaterialRawLoader.#field_2709++;
                    }
                }
                MaterialRawLoader.#field_2712 = new MaterialRaw(-1, null);
                return true;
            }
        }
        return false;
    }
}
