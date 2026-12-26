import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { MaterialRaw } from './MaterialRaw';

// 783 obf: e.ebc.e
// 783 obf: e.ebc
export class MaterialRawLoader {
    // 783 obf: e.ebc.c
    static #field_7857: {
        // 783 obf: e._lja
        indexReady: (arg0: unknown) => unknown;

        // 783 obf: e._lje
        groupReady: (arg0: unknown, arg1: number) => unknown;

        // 783 obf: e._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

        // 783 obf: e.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 783 obf: e.ebc.a
    static #field_7858: unknown;

    // 783 obf: e.ebc.i
    static readonly #field_7859 = 65535;

    // 783 obf: e.ebc.h
    static #field_7860 = 0;

    // 783 obf: e.ebc.g
    static #field_7861 = 0;

    // 783 obf: e.ebc.d
    static #field_7862: MaterialRaw[] | null = null;

    // 783 obf: e.ebc.b
    static #field_7863: MaterialRaw | null = null;

    private constructor() {}

    // 783 obf: e.ebc._lkn
    static getMaterialCount(): number {
        return MaterialRawLoader.#field_7860;
    }

    // 783 obf: e.ebc._lkp
    static getMaterialArrayLength(): number {
        return MaterialRawLoader.#field_7861;
    }

    // 783 obf: e.ebc._bg
    static init(
        arg0: {
            // 783 obf: e._lja
            indexReady: (arg0: unknown) => unknown;

            // 783 obf: e._lje
            groupReady: (arg0: unknown, arg1: number) => unknown;

            // 783 obf: e._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

            // 783 obf: e.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown
    ): void {
        MaterialRawLoader.#field_7857 = arg0;
        MaterialRawLoader.#field_7858 = arg1;
    }

    // 783 obf: e.ebc._kb
    static destroy(): void {
        MaterialRawLoader.#field_7860 = 0;
        MaterialRawLoader.#field_7861 = 0;
        MaterialRawLoader.#field_7862 = null;
        MaterialRawLoader.#field_7863 = null;
    }

    // 783 obf: e.ebc._lkr
    static getMaterialRaws(): MaterialRaw[] | null {
        return MaterialRawLoader.#field_7862;
    }

    // 783 obf: e.ebc._lks
    static getNullMaterialRaw(): MaterialRaw | null {
        return MaterialRawLoader.#field_7863;
    }

    // 783 obf: e.ebc._qf
    static service(): boolean {
        if (!MaterialRawLoader.#field_7857.indexReady(MaterialRawLoader.#field_7858)) {
            return false;
        }
        if (MaterialRawLoader.#field_7862 === null) {
            const var1 = MaterialRawLoader.#field_7857.groupReady(MaterialRawLoader.#field_7858, 0);
            if (var1) {
                MaterialRawLoader.#field_7861 = MaterialRawLoader.#field_7857
                    .getIndex(MaterialRawLoader.#field_7858)
                    .getGroupFileArrayLength(0);
                MaterialRawLoader.#field_7862 = new Array<MaterialRaw>(MaterialRawLoader.#field_7861 + 1);
                for (let var2 = 0; var2 < MaterialRawLoader.#field_7861; var2++) {
                    const var3 = MaterialRawLoader.#field_7857.getFile(MaterialRawLoader.#field_7858, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        MaterialRawLoader.#field_7862[var2] = new (
                            MaterialRaw as (new (arg0: number, arg1: typeof var3) => MaterialRaw) & typeof MaterialRaw
                        )(var2, var3);
                        MaterialRawLoader.#field_7860++;
                    }
                }
                MaterialRawLoader.#field_7863 = new (MaterialRaw as (new (arg0: number, arg1: null) => MaterialRaw) & typeof MaterialRaw)(
                    -1,
                    null
                );
                return true;
            }
        }
        return false;
    }
}
