import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { MaterialRaw } from './MaterialRaw';

// 831 obf: d.ebc.e
// 831 obf: d.ebc
export class MaterialRawLoader {
    // 831 obf: d.ebc.c
    static #field_8237: {
        // 831 obf: d._lja
        indexReady: (arg0: unknown) => unknown;

        // 831 obf: d._lje
        groupReady: (arg0: unknown, arg1: number) => unknown;

        // 831 obf: d._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

        // 831 obf: d.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 831 obf: d.ebc.a
    static #field_8238: unknown;

    // 831 obf: d.ebc.i
    static readonly #field_8239 = 65535;

    // 831 obf: d.ebc.h
    static #field_8240 = 0;

    // 831 obf: d.ebc.g
    static #field_8241 = 0;

    // 831 obf: d.ebc.d
    static #field_8242: MaterialRaw[] | null = null;

    // 831 obf: d.ebc.b
    static #field_8243: MaterialRaw | null = null;

    private constructor() {}

    // 831 obf: d.ebc._lkn
    static getMaterialCount(): number {
        return MaterialRawLoader.#field_8240;
    }

    // 831 obf: d.ebc._lkp
    static getMaterialArrayLength(): number {
        return MaterialRawLoader.#field_8241;
    }

    // 831 obf: d.ebc._bg
    static init(
        arg0: {
            // 831 obf: d._lja
            indexReady: (arg0: unknown) => unknown;

            // 831 obf: d._lje
            groupReady: (arg0: unknown, arg1: number) => unknown;

            // 831 obf: d._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

            // 831 obf: d.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown
    ): void {
        MaterialRawLoader.#field_8237 = arg0;
        MaterialRawLoader.#field_8238 = arg1;
    }

    // 831 obf: d.ebc._kb
    static destroy(): void {
        MaterialRawLoader.#field_8240 = 0;
        MaterialRawLoader.#field_8241 = 0;
        MaterialRawLoader.#field_8242 = null;
        MaterialRawLoader.#field_8243 = null;
    }

    // 831 obf: d.ebc._lkr
    static getMaterialRaws(): MaterialRaw[] | null {
        return MaterialRawLoader.#field_8242;
    }

    // 831 obf: d.ebc._lks
    static getNullMaterialRaw(): MaterialRaw | null {
        return MaterialRawLoader.#field_8243;
    }

    // 831 obf: d.ebc._qf
    static service(): boolean {
        if (!MaterialRawLoader.#field_8237.indexReady(MaterialRawLoader.#field_8238)) {
            return false;
        }
        if (MaterialRawLoader.#field_8242 === null) {
            const var1 = MaterialRawLoader.#field_8237.groupReady(MaterialRawLoader.#field_8238, 0);
            if (var1) {
                MaterialRawLoader.#field_8241 = MaterialRawLoader.#field_8237
                    .getIndex(MaterialRawLoader.#field_8238)
                    .getGroupFileArrayLength(0);
                MaterialRawLoader.#field_8242 = new Array<MaterialRaw>(MaterialRawLoader.#field_8241 + 1);
                for (let var2 = 0; var2 < MaterialRawLoader.#field_8241; var2++) {
                    const var3 = MaterialRawLoader.#field_8237.getFile(MaterialRawLoader.#field_8238, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        MaterialRawLoader.#field_8242[var2] = new (
                            MaterialRaw as (new (arg0: number, arg1: typeof var3) => MaterialRaw) & typeof MaterialRaw
                        )(var2, var3);
                        MaterialRawLoader.#field_8240++;
                    }
                }
                MaterialRawLoader.#field_8243 = new (MaterialRaw as (new (arg0: number, arg1: null) => MaterialRaw) & typeof MaterialRaw)(
                    -1,
                    null
                );
                return true;
            }
        }
        return false;
    }
}
