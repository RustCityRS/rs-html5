import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { MaterialRaw } from './MaterialRaw';

// 858 obf: f.ebc.e
// 858 obf: f.ebc
export class MaterialRawLoader {
    // 858 obf: f.ebc.c
    static #field_6449: {
        // 858 obf: f._lja
        indexReady: (arg0: unknown) => unknown;

        // 858 obf: f._lje
        groupReady: (arg0: unknown, arg1: number) => unknown;

        // 858 obf: f._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

        // 858 obf: f.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 858 obf: f.ebc.a
    static #field_6450: unknown;

    // 858 obf: f.ebc.i
    static readonly #field_6451 = 65535;

    // 858 obf: f.ebc.h
    static #field_6452 = 0;

    // 858 obf: f.ebc.g
    static #field_6453 = 0;

    // 858 obf: f.ebc.d
    static #field_6454: MaterialRaw[] | null = null;

    // 858 obf: f.ebc.b
    static #field_6455: MaterialRaw | null = null;

    private constructor() {}

    // 858 obf: f.ebc._lkn
    static getMaterialCount(): number {
        return MaterialRawLoader.#field_6452;
    }

    // 858 obf: f.ebc._lkp
    static getMaterialArrayLength(): number {
        return MaterialRawLoader.#field_6453;
    }

    // 858 obf: f.ebc._bg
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
        MaterialRawLoader.#field_6449 = arg0;
        MaterialRawLoader.#field_6450 = arg1;
    }

    // 858 obf: f.ebc._kb
    static destroy(): void {
        MaterialRawLoader.#field_6452 = 0;
        MaterialRawLoader.#field_6453 = 0;
        MaterialRawLoader.#field_6454 = null;
        MaterialRawLoader.#field_6455 = null;
    }

    // 858 obf: f.ebc._lkr
    static getMaterialRaws(): MaterialRaw[] | null {
        return MaterialRawLoader.#field_6454;
    }

    // 858 obf: f.ebc._lks
    static getNullMaterialRaw(): MaterialRaw | null {
        return MaterialRawLoader.#field_6455;
    }

    // 858 obf: f.ebc._qf
    static service(): boolean {
        if (!MaterialRawLoader.#field_6449.indexReady(MaterialRawLoader.#field_6450)) {
            return false;
        }
        if (MaterialRawLoader.#field_6454 === null) {
            const var1 = MaterialRawLoader.#field_6449.groupReady(MaterialRawLoader.#field_6450, 0);
            if (var1) {
                MaterialRawLoader.#field_6453 = MaterialRawLoader.#field_6449
                    .getIndex(MaterialRawLoader.#field_6450)
                    .getGroupFileArrayLength(0);
                MaterialRawLoader.#field_6454 = new Array<MaterialRaw>(MaterialRawLoader.#field_6453 + 1);
                for (let var2 = 0; var2 < MaterialRawLoader.#field_6453; var2++) {
                    const var3 = MaterialRawLoader.#field_6449.getFile(MaterialRawLoader.#field_6450, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        MaterialRawLoader.#field_6454[var2] = new (
                            MaterialRaw as (new (arg0: number, arg1: typeof var3) => MaterialRaw) & typeof MaterialRaw
                        )(var2, var3);
                        MaterialRawLoader.#field_6452++;
                    }
                }
                MaterialRawLoader.#field_6455 = new (MaterialRaw as (new (arg0: number, arg1: null) => MaterialRaw) & typeof MaterialRaw)(
                    -1,
                    null
                );
                return true;
            }
        }
        return false;
    }
}
