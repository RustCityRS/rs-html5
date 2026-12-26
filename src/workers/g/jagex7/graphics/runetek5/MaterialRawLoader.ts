import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { MaterialRaw } from './MaterialRaw';

// 854 obf: g.fum.e
// 854 obf: g.fum
export class MaterialRawLoader {
    // 854 obf: g.fum.c
    static #field_9324: {
        // 854 obf: g._lja
        indexReady: (arg0: unknown) => unknown;

        // 854 obf: g._lje
        groupReady: (arg0: unknown, arg1: number) => unknown;

        // 854 obf: g._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

        // 854 obf: g.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 854 obf: g.fum.a
    static #field_9325: unknown;

    // 854 obf: g.fum.i
    static readonly #field_9326 = 65535;

    // 854 obf: g.fum.h
    static #field_9327 = 0;

    // 854 obf: g.fum.g
    static #field_9328 = 0;

    // 854 obf: g.fum.d
    static #field_9329: MaterialRaw[] | null = null;

    // 854 obf: g.fum.b
    static #field_9330: MaterialRaw | null = null;

    private constructor() {}

    // 854 obf: g.fum._lkn
    static getMaterialCount(): number {
        return MaterialRawLoader.#field_9327;
    }

    // 854 obf: g.fum._lkp
    static getMaterialArrayLength(): number {
        return MaterialRawLoader.#field_9328;
    }

    // 854 obf: g.fum._bg
    static init(
        arg0: {
            // 854 obf: g._lja
            indexReady: (arg0: unknown) => unknown;

            // 854 obf: g._lje
            groupReady: (arg0: unknown, arg1: number) => unknown;

            // 854 obf: g._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

            // 854 obf: g.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown
    ): void {
        MaterialRawLoader.#field_9324 = arg0;
        MaterialRawLoader.#field_9325 = arg1;
    }

    // 854 obf: g.fum._kb
    static destroy(): void {
        MaterialRawLoader.#field_9327 = 0;
        MaterialRawLoader.#field_9328 = 0;
        MaterialRawLoader.#field_9329 = null;
        MaterialRawLoader.#field_9330 = null;
    }

    // 854 obf: g.fum._lkr
    static getMaterialRaws(): MaterialRaw[] | null {
        return MaterialRawLoader.#field_9329;
    }

    // 854 obf: g.fum._lks
    static getNullMaterialRaw(): MaterialRaw | null {
        return MaterialRawLoader.#field_9330;
    }

    // 854 obf: g.fum._qf
    static service(): boolean {
        if (!MaterialRawLoader.#field_9324.indexReady(MaterialRawLoader.#field_9325)) {
            return false;
        }
        if (MaterialRawLoader.#field_9329 === null) {
            const var1 = MaterialRawLoader.#field_9324.groupReady(MaterialRawLoader.#field_9325, 0);
            if (var1) {
                MaterialRawLoader.#field_9328 = MaterialRawLoader.#field_9324
                    .getIndex(MaterialRawLoader.#field_9325)
                    .getGroupFileArrayLength(0);
                MaterialRawLoader.#field_9329 = new Array<MaterialRaw>(MaterialRawLoader.#field_9328 + 1);
                for (let var2 = 0; var2 < MaterialRawLoader.#field_9328; var2++) {
                    const var3 = MaterialRawLoader.#field_9324.getFile(MaterialRawLoader.#field_9325, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        MaterialRawLoader.#field_9329[var2] = new (
                            MaterialRaw as (new (arg0: number, arg1: typeof var3) => MaterialRaw) & typeof MaterialRaw
                        )(var2, var3);
                        MaterialRawLoader.#field_9327++;
                    }
                }
                MaterialRawLoader.#field_9330 = new MaterialRaw(-1, null);
                return true;
            }
        }
        return false;
    }
}
