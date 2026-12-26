import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { MaterialRaw } from './MaterialRaw';

// 855 obf: h.fum.e
// 855 obf: h.fum
export class MaterialRawLoader {
    // 855 obf: h.fum.c
    static #field_9318: {
        // 855 obf: h._lja
        indexReady: (arg0: unknown) => unknown;

        // 855 obf: h._lje
        groupReady: (arg0: unknown, arg1: number) => unknown;

        // 855 obf: h._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

        // 855 obf: h.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 855 obf: h.fum.a
    static #field_9319: unknown;

    // 855 obf: h.fum.i
    static readonly #field_9320 = 65535;

    // 855 obf: h.fum.h
    static #field_9321 = 0;

    // 855 obf: h.fum.g
    static #field_9322 = 0;

    // 855 obf: h.fum.d
    static #field_9323: MaterialRaw[] | null = null;

    // 855 obf: h.fum.b
    static #field_9324: MaterialRaw | null = null;

    private constructor() {}

    // 855 obf: h.fum._lkn
    static getMaterialCount(): number {
        return MaterialRawLoader.#field_9321;
    }

    // 855 obf: h.fum._lkp
    static getMaterialArrayLength(): number {
        return MaterialRawLoader.#field_9322;
    }

    // 855 obf: h.fum._bg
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
        MaterialRawLoader.#field_9318 = arg0;
        MaterialRawLoader.#field_9319 = arg1;
    }

    // 855 obf: h.fum._kb
    static destroy(): void {
        MaterialRawLoader.#field_9321 = 0;
        MaterialRawLoader.#field_9322 = 0;
        MaterialRawLoader.#field_9323 = null;
        MaterialRawLoader.#field_9324 = null;
    }

    // 855 obf: h.fum._lkr
    static getMaterialRaws(): MaterialRaw[] | null {
        return MaterialRawLoader.#field_9323;
    }

    // 855 obf: h.fum._lks
    static getNullMaterialRaw(): MaterialRaw | null {
        return MaterialRawLoader.#field_9324;
    }

    // 855 obf: h.fum._qf
    static service(): boolean {
        if (!MaterialRawLoader.#field_9318.indexReady(MaterialRawLoader.#field_9319)) {
            return false;
        }
        if (MaterialRawLoader.#field_9323 === null) {
            const var1 = MaterialRawLoader.#field_9318.groupReady(MaterialRawLoader.#field_9319, 0);
            if (var1) {
                MaterialRawLoader.#field_9322 = MaterialRawLoader.#field_9318
                    .getIndex(MaterialRawLoader.#field_9319)
                    .getGroupFileArrayLength(0);
                MaterialRawLoader.#field_9323 = new Array<MaterialRaw>(MaterialRawLoader.#field_9322 + 1);
                for (let var2 = 0; var2 < MaterialRawLoader.#field_9322; var2++) {
                    const var3 = MaterialRawLoader.#field_9318.getFile(MaterialRawLoader.#field_9319, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        MaterialRawLoader.#field_9323[var2] = new (
                            MaterialRaw as (new (arg0: number, arg1: typeof var3) => MaterialRaw) & typeof MaterialRaw
                        )(var2, var3);
                        MaterialRawLoader.#field_9321++;
                    }
                }
                MaterialRawLoader.#field_9324 = new MaterialRaw(-1, null);
                return true;
            }
        }
        return false;
    }
}
