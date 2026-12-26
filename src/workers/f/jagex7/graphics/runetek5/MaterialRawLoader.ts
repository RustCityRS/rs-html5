import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { MaterialRaw } from './MaterialRaw';

// 855 obf: f.ebc.e
// 855 obf: f.ebc
export class MaterialRawLoader {
    // 855 obf: f.ebc.c
    static #field_8165: {
        // 855 obf: f._lja
        indexReady: (arg0: unknown) => unknown;

        // 855 obf: f._lje
        groupReady: (arg0: unknown, arg1: number) => unknown;

        // 855 obf: f._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

        // 855 obf: f.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 855 obf: f.ebc.a
    static #field_8166: unknown;

    // 855 obf: f.ebc.i
    static readonly #field_8167 = 65535;

    // 855 obf: f.ebc.h
    static #field_8168 = 0;

    // 855 obf: f.ebc.g
    static #field_8169 = 0;

    // 855 obf: f.ebc.d
    static #field_8170: MaterialRaw[] | null = null;

    // 855 obf: f.ebc.b
    static #field_8171: MaterialRaw | null = null;

    private constructor() {}

    // 855 obf: f.ebc._lkn
    static getMaterialCount(): number {
        return MaterialRawLoader.#field_8168;
    }

    // 855 obf: f.ebc._lkp
    static getMaterialArrayLength(): number {
        return MaterialRawLoader.#field_8169;
    }

    // 855 obf: f.ebc._bg
    static init(
        arg0: {
            // 855 obf: f._lja
            indexReady: (arg0: unknown) => unknown;

            // 855 obf: f._lje
            groupReady: (arg0: unknown, arg1: number) => unknown;

            // 855 obf: f._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

            // 855 obf: f.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown
    ): void {
        MaterialRawLoader.#field_8165 = arg0;
        MaterialRawLoader.#field_8166 = arg1;
    }

    // 855 obf: f.ebc._kb
    static destroy(): void {
        MaterialRawLoader.#field_8168 = 0;
        MaterialRawLoader.#field_8169 = 0;
        MaterialRawLoader.#field_8170 = null;
        MaterialRawLoader.#field_8171 = null;
    }

    // 855 obf: f.ebc._lkr
    static getMaterialRaws(): MaterialRaw[] | null {
        return MaterialRawLoader.#field_8170;
    }

    // 855 obf: f.ebc._lks
    static getNullMaterialRaw(): MaterialRaw | null {
        return MaterialRawLoader.#field_8171;
    }

    // 855 obf: f.ebc._qf
    static service(): boolean {
        if (!MaterialRawLoader.#field_8165.indexReady(MaterialRawLoader.#field_8166)) {
            return false;
        }
        if (MaterialRawLoader.#field_8170 === null) {
            const var1 = MaterialRawLoader.#field_8165.groupReady(MaterialRawLoader.#field_8166, 0);
            if (var1) {
                MaterialRawLoader.#field_8169 = MaterialRawLoader.#field_8165
                    .getIndex(MaterialRawLoader.#field_8166)
                    .getGroupFileArrayLength(0);
                MaterialRawLoader.#field_8170 = new Array<MaterialRaw>(MaterialRawLoader.#field_8169 + 1);
                for (let var2 = 0; var2 < MaterialRawLoader.#field_8169; var2++) {
                    const var3 = MaterialRawLoader.#field_8165.getFile(MaterialRawLoader.#field_8166, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        MaterialRawLoader.#field_8170[var2] = new (
                            MaterialRaw as (new (arg0: number, arg1: typeof var3) => MaterialRaw) & typeof MaterialRaw
                        )(var2, var3);
                        MaterialRawLoader.#field_8168++;
                    }
                }
                MaterialRawLoader.#field_8171 = new (MaterialRaw as (new (arg0: number, arg1: null) => MaterialRaw) & typeof MaterialRaw)(
                    -1,
                    null
                );
                return true;
            }
        }
        return false;
    }
}
