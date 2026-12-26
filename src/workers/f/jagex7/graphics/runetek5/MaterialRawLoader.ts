import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { MaterialRaw } from './MaterialRaw';

// 854 obf: f.ebc.e
// 854 obf: f.ebc
export class MaterialRawLoader {
    // 854 obf: f.ebc.c
    static #field_8173: {
        // 854 obf: f._lja
        indexReady: (arg0: unknown) => unknown;

        // 854 obf: f._lje
        groupReady: (arg0: unknown, arg1: number) => unknown;

        // 854 obf: f._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

        // 854 obf: f.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 854 obf: f.ebc.a
    static #field_8174: unknown;

    // 854 obf: f.ebc.i
    static readonly #field_8175 = 65535;

    // 854 obf: f.ebc.h
    static #field_8176 = 0;

    // 854 obf: f.ebc.g
    static #field_8177 = 0;

    // 854 obf: f.ebc.d
    static #field_8178: MaterialRaw[] | null = null;

    // 854 obf: f.ebc.b
    static #field_8179: MaterialRaw | null = null;

    private constructor() {}

    // 854 obf: f.ebc._lkn
    static getMaterialCount(): number {
        return MaterialRawLoader.#field_8176;
    }

    // 854 obf: f.ebc._lkp
    static getMaterialArrayLength(): number {
        return MaterialRawLoader.#field_8177;
    }

    // 854 obf: f.ebc._bg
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
        MaterialRawLoader.#field_8173 = arg0;
        MaterialRawLoader.#field_8174 = arg1;
    }

    // 854 obf: f.ebc._kb
    static destroy(): void {
        MaterialRawLoader.#field_8176 = 0;
        MaterialRawLoader.#field_8177 = 0;
        MaterialRawLoader.#field_8178 = null;
        MaterialRawLoader.#field_8179 = null;
    }

    // 854 obf: f.ebc._lkr
    static getMaterialRaws(): MaterialRaw[] | null {
        return MaterialRawLoader.#field_8178;
    }

    // 854 obf: f.ebc._lks
    static getNullMaterialRaw(): MaterialRaw | null {
        return MaterialRawLoader.#field_8179;
    }

    // 854 obf: f.ebc._qf
    static service(): boolean {
        if (!MaterialRawLoader.#field_8173.indexReady(MaterialRawLoader.#field_8174)) {
            return false;
        }
        if (MaterialRawLoader.#field_8178 === null) {
            const var1 = MaterialRawLoader.#field_8173.groupReady(MaterialRawLoader.#field_8174, 0);
            if (var1) {
                MaterialRawLoader.#field_8177 = MaterialRawLoader.#field_8173
                    .getIndex(MaterialRawLoader.#field_8174)
                    .getGroupFileArrayLength(0);
                MaterialRawLoader.#field_8178 = new Array<MaterialRaw>(MaterialRawLoader.#field_8177 + 1);
                for (let var2 = 0; var2 < MaterialRawLoader.#field_8177; var2++) {
                    const var3 = MaterialRawLoader.#field_8173.getFile(MaterialRawLoader.#field_8174, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        MaterialRawLoader.#field_8178[var2] = new (
                            MaterialRaw as (new (arg0: number, arg1: typeof var3) => MaterialRaw) & typeof MaterialRaw
                        )(var2, var3);
                        MaterialRawLoader.#field_8176++;
                    }
                }
                MaterialRawLoader.#field_8179 = new (MaterialRaw as (new (arg0: number, arg1: null) => MaterialRaw) & typeof MaterialRaw)(
                    -1,
                    null
                );
                return true;
            }
        }
        return false;
    }
}
