import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { MaterialRaw } from './MaterialRaw';

// 789 obf: e.ebc.e
// 789 obf: e.ebc
export class MaterialRawLoader {
    // 789 obf: e.ebc.c
    static #field_7966: {
        // 789 obf: e._lja
        indexReady: (arg0: unknown) => unknown;

        // 789 obf: e._lje
        groupReady: (arg0: unknown, arg1: number) => unknown;

        // 789 obf: e._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

        // 789 obf: e.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 789 obf: e.ebc.a
    static #field_7967: unknown;

    // 789 obf: e.ebc.i
    static readonly #field_7968 = 65535;

    // 789 obf: e.ebc.h
    static #field_7969 = 0;

    // 789 obf: e.ebc.g
    static #field_7970 = 0;

    // 789 obf: e.ebc.d
    static #field_7971: MaterialRaw[] | null = null;

    // 789 obf: e.ebc.b
    static #field_7972: MaterialRaw | null = null;

    private constructor() {}

    // 789 obf: e.ebc._lkn
    static getMaterialCount(): number {
        return MaterialRawLoader.#field_7969;
    }

    // 789 obf: e.ebc._lkp
    static getMaterialArrayLength(): number {
        return MaterialRawLoader.#field_7970;
    }

    // 789 obf: e.ebc._bg
    static init(
        arg0: {
            // 789 obf: e._lja
            indexReady: (arg0: unknown) => unknown;

            // 789 obf: e._lje
            groupReady: (arg0: unknown, arg1: number) => unknown;

            // 789 obf: e._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

            // 789 obf: e.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown
    ): void {
        MaterialRawLoader.#field_7966 = arg0;
        MaterialRawLoader.#field_7967 = arg1;
    }

    // 789 obf: e.ebc._kb
    static destroy(): void {
        MaterialRawLoader.#field_7969 = 0;
        MaterialRawLoader.#field_7970 = 0;
        MaterialRawLoader.#field_7971 = null;
        MaterialRawLoader.#field_7972 = null;
    }

    // 789 obf: e.ebc._lkr
    static getMaterialRaws(): MaterialRaw[] | null {
        return MaterialRawLoader.#field_7971;
    }

    // 789 obf: e.ebc._lks
    static getNullMaterialRaw(): MaterialRaw | null {
        return MaterialRawLoader.#field_7972;
    }

    // 789 obf: e.ebc._qf
    static service(): boolean {
        if (!MaterialRawLoader.#field_7966.indexReady(MaterialRawLoader.#field_7967)) {
            return false;
        }
        if (MaterialRawLoader.#field_7971 === null) {
            const var1 = MaterialRawLoader.#field_7966.groupReady(MaterialRawLoader.#field_7967, 0);
            if (var1) {
                MaterialRawLoader.#field_7970 = MaterialRawLoader.#field_7966
                    .getIndex(MaterialRawLoader.#field_7967)
                    .getGroupFileArrayLength(0);
                MaterialRawLoader.#field_7971 = new Array<MaterialRaw>(MaterialRawLoader.#field_7970 + 1);
                for (let var2 = 0; var2 < MaterialRawLoader.#field_7970; var2++) {
                    const var3 = MaterialRawLoader.#field_7966.getFile(MaterialRawLoader.#field_7967, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        MaterialRawLoader.#field_7971[var2] = new (
                            MaterialRaw as (new (arg0: number, arg1: typeof var3) => MaterialRaw) & typeof MaterialRaw
                        )(var2, var3);
                        MaterialRawLoader.#field_7969++;
                    }
                }
                MaterialRawLoader.#field_7972 = new (MaterialRaw as (new (arg0: number, arg1: null) => MaterialRaw) & typeof MaterialRaw)(
                    -1,
                    null
                );
                return true;
            }
        }
        return false;
    }
}
