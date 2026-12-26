import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { MaterialRaw } from './MaterialRaw';

// 780 obf: g.fum.e
// 780 obf: g.fum
export class MaterialRawLoader {
    // 780 obf: g.fum.c
    static #field_8976: {
        // 780 obf: g._lja
        indexReady: (arg0: unknown) => unknown;

        // 780 obf: g._lje
        groupReady: (arg0: unknown, arg1: number) => unknown;

        // 780 obf: g._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

        // 780 obf: g.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 780 obf: g.fum.a
    static #field_8977: unknown;

    // 780 obf: g.fum.i
    static readonly #field_8978 = 65535;

    // 780 obf: g.fum.h
    static #field_8979 = 0;

    // 780 obf: g.fum.g
    static #field_8980 = 0;

    // 780 obf: g.fum.d
    static #field_8981: MaterialRaw[] | null = null;

    // 780 obf: g.fum.b
    static #field_8982: MaterialRaw | null = null;

    private constructor() {}

    // 780 obf: g.fum._lkn
    static getMaterialCount(): number {
        return MaterialRawLoader.#field_8979;
    }

    // 780 obf: g.fum._lkp
    static getMaterialArrayLength(): number {
        return MaterialRawLoader.#field_8980;
    }

    // 780 obf: g.fum._bg
    static init(
        arg0: {
            // 780 obf: g._lja
            indexReady: (arg0: unknown) => unknown;

            // 780 obf: g._lje
            groupReady: (arg0: unknown, arg1: number) => unknown;

            // 780 obf: g._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

            // 780 obf: g.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown
    ): void {
        MaterialRawLoader.#field_8976 = arg0;
        MaterialRawLoader.#field_8977 = arg1;
    }

    // 780 obf: g.fum._kb
    static destroy(): void {
        MaterialRawLoader.#field_8979 = 0;
        MaterialRawLoader.#field_8980 = 0;
        MaterialRawLoader.#field_8981 = null;
        MaterialRawLoader.#field_8982 = null;
    }

    // 780 obf: g.fum._lkr
    static getMaterialRaws(): MaterialRaw[] | null {
        return MaterialRawLoader.#field_8981;
    }

    // 780 obf: g.fum._lks
    static getNullMaterialRaw(): MaterialRaw | null {
        return MaterialRawLoader.#field_8982;
    }

    // 780 obf: g.fum._qf
    static service(): boolean {
        if (!MaterialRawLoader.#field_8976.indexReady(MaterialRawLoader.#field_8977)) {
            return false;
        }
        if (MaterialRawLoader.#field_8981 === null) {
            const var1 = MaterialRawLoader.#field_8976.groupReady(MaterialRawLoader.#field_8977, 0);
            if (var1) {
                MaterialRawLoader.#field_8980 = MaterialRawLoader.#field_8976
                    .getIndex(MaterialRawLoader.#field_8977)
                    .getGroupFileArrayLength(0);
                MaterialRawLoader.#field_8981 = new Array<MaterialRaw>(MaterialRawLoader.#field_8980 + 1);
                for (let var2 = 0; var2 < MaterialRawLoader.#field_8980; var2++) {
                    const var3 = MaterialRawLoader.#field_8976.getFile(MaterialRawLoader.#field_8977, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        MaterialRawLoader.#field_8981[var2] = new (
                            MaterialRaw as (new (arg0: number, arg1: typeof var3) => MaterialRaw) & typeof MaterialRaw
                        )(var2, var3);
                        MaterialRawLoader.#field_8979++;
                    }
                }
                MaterialRawLoader.#field_8982 = new MaterialRaw(-1, null);
                return true;
            }
        }
        return false;
    }
}
