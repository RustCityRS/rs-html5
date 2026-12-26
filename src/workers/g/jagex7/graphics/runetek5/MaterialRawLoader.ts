import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { MaterialRaw } from './MaterialRaw';

// 858 obf: g.fum.e
// 858 obf: g.fum
export class MaterialRawLoader {
    // 858 obf: g.fum.c
    static #field_7602: {
        // 858 obf: g._lja
        indexReady: (arg0: unknown) => unknown;

        // 858 obf: g._lje
        groupReady: (arg0: unknown, arg1: number) => unknown;

        // 858 obf: g._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

        // 858 obf: g.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 858 obf: g.fum.a
    static #field_7603: unknown;

    // 858 obf: g.fum.i
    static readonly #field_7604 = 65535;

    // 858 obf: g.fum.h
    static #field_7605 = 0;

    // 858 obf: g.fum.g
    static #field_7606 = 0;

    // 858 obf: g.fum.d
    static #field_7607: MaterialRaw[] | null = null;

    // 858 obf: g.fum.b
    static #field_7608: MaterialRaw | null = null;

    private constructor() {}

    // 858 obf: g.fum._lkn
    static getMaterialCount(): number {
        return MaterialRawLoader.#field_7605;
    }

    // 858 obf: g.fum._lkp
    static getMaterialArrayLength(): number {
        return MaterialRawLoader.#field_7606;
    }

    // 858 obf: g.fum._bg
    static init(
        arg0: {
            // 858 obf: g._lja
            indexReady: (arg0: unknown) => unknown;

            // 858 obf: g._lje
            groupReady: (arg0: unknown, arg1: number) => unknown;

            // 858 obf: g._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

            // 858 obf: g.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown
    ): void {
        MaterialRawLoader.#field_7602 = arg0;
        MaterialRawLoader.#field_7603 = arg1;
    }

    // 858 obf: g.fum._kb
    static destroy(): void {
        MaterialRawLoader.#field_7605 = 0;
        MaterialRawLoader.#field_7606 = 0;
        MaterialRawLoader.#field_7607 = null;
        MaterialRawLoader.#field_7608 = null;
    }

    // 858 obf: g.fum._lkr
    static getMaterialRaws(): MaterialRaw[] | null {
        return MaterialRawLoader.#field_7607;
    }

    // 858 obf: g.fum._lks
    static getNullMaterialRaw(): MaterialRaw | null {
        return MaterialRawLoader.#field_7608;
    }

    // 858 obf: g.fum._qf
    static service(): boolean {
        if (!MaterialRawLoader.#field_7602.indexReady(MaterialRawLoader.#field_7603)) {
            return false;
        }
        if (MaterialRawLoader.#field_7607 === null) {
            const var1 = MaterialRawLoader.#field_7602.groupReady(MaterialRawLoader.#field_7603, 0);
            if (var1) {
                MaterialRawLoader.#field_7606 = MaterialRawLoader.#field_7602
                    .getIndex(MaterialRawLoader.#field_7603)
                    .getGroupFileArrayLength(0);
                MaterialRawLoader.#field_7607 = new Array<MaterialRaw>(MaterialRawLoader.#field_7606 + 1);
                for (let var2 = 0; var2 < MaterialRawLoader.#field_7606; var2++) {
                    const var3 = MaterialRawLoader.#field_7602.getFile(MaterialRawLoader.#field_7603, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        MaterialRawLoader.#field_7607[var2] = new (
                            MaterialRaw as (new (arg0: number, arg1: typeof var3) => MaterialRaw) & typeof MaterialRaw
                        )(var2, var3);
                        MaterialRawLoader.#field_7605++;
                    }
                }
                MaterialRawLoader.#field_7608 = new MaterialRaw(-1, null);
                return true;
            }
        }
        return false;
    }
}
