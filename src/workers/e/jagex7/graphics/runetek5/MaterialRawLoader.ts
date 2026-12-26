import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { MaterialRaw } from './MaterialRaw';

// 822 obf: e.ebc.e
// 822 obf: e.ebc
export class MaterialRawLoader {
    // 822 obf: e.ebc.c
    static #field_8193: {
        // 822 obf: e._lja
        indexReady: (arg0: unknown) => unknown;

        // 822 obf: e._lje
        groupReady: (arg0: unknown, arg1: number) => unknown;

        // 822 obf: e._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

        // 822 obf: e.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 822 obf: e.ebc.a
    static #field_8194: unknown;

    // 822 obf: e.ebc.i
    static readonly #field_8195 = 65535;

    // 822 obf: e.ebc.h
    static #field_8196 = 0;

    // 822 obf: e.ebc.g
    static #field_8197 = 0;

    // 822 obf: e.ebc.d
    static #field_8198: MaterialRaw[] | null = null;

    // 822 obf: e.ebc.b
    static #field_8199: MaterialRaw | null = null;

    private constructor() {}

    // 822 obf: e.ebc._lkn
    static getMaterialCount(): number {
        return MaterialRawLoader.#field_8196;
    }

    // 822 obf: e.ebc._lkp
    static getMaterialArrayLength(): number {
        return MaterialRawLoader.#field_8197;
    }

    // 822 obf: e.ebc._bg
    static init(
        arg0: {
            // 822 obf: e._lja
            indexReady: (arg0: unknown) => unknown;

            // 822 obf: e._lje
            groupReady: (arg0: unknown, arg1: number) => unknown;

            // 822 obf: e._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

            // 822 obf: e.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown
    ): void {
        MaterialRawLoader.#field_8193 = arg0;
        MaterialRawLoader.#field_8194 = arg1;
    }

    // 822 obf: e.ebc._kb
    static destroy(): void {
        MaterialRawLoader.#field_8196 = 0;
        MaterialRawLoader.#field_8197 = 0;
        MaterialRawLoader.#field_8198 = null;
        MaterialRawLoader.#field_8199 = null;
    }

    // 822 obf: e.ebc._lkr
    static getMaterialRaws(): MaterialRaw[] | null {
        return MaterialRawLoader.#field_8198;
    }

    // 822 obf: e.ebc._lks
    static getNullMaterialRaw(): MaterialRaw | null {
        return MaterialRawLoader.#field_8199;
    }

    // 822 obf: e.ebc._qf
    static service(): boolean {
        if (!MaterialRawLoader.#field_8193.indexReady(MaterialRawLoader.#field_8194)) {
            return false;
        }
        if (MaterialRawLoader.#field_8198 === null) {
            const var1 = MaterialRawLoader.#field_8193.groupReady(MaterialRawLoader.#field_8194, 0);
            if (var1) {
                MaterialRawLoader.#field_8197 = MaterialRawLoader.#field_8193
                    .getIndex(MaterialRawLoader.#field_8194)
                    .getGroupFileArrayLength(0);
                MaterialRawLoader.#field_8198 = new Array<MaterialRaw>(MaterialRawLoader.#field_8197 + 1);
                for (let var2 = 0; var2 < MaterialRawLoader.#field_8197; var2++) {
                    const var3 = MaterialRawLoader.#field_8193.getFile(MaterialRawLoader.#field_8194, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        MaterialRawLoader.#field_8198[var2] = new (
                            MaterialRaw as (new (arg0: number, arg1: typeof var3) => MaterialRaw) & typeof MaterialRaw
                        )(var2, var3);
                        MaterialRawLoader.#field_8196++;
                    }
                }
                MaterialRawLoader.#field_8199 = new (MaterialRaw as (new (arg0: number, arg1: null) => MaterialRaw) & typeof MaterialRaw)(
                    -1,
                    null
                );
                return true;
            }
        }
        return false;
    }
}
