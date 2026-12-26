import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { MaterialRaw } from './MaterialRaw';

// 822 obf: g.fum.e
// 822 obf: g.fum
export class MaterialRawLoader {
    // 822 obf: g.fum.c
    static #field_9345: {
        // 822 obf: g._lja
        indexReady: (arg0: unknown) => unknown;

        // 822 obf: g._lje
        groupReady: (arg0: unknown, arg1: number) => unknown;

        // 822 obf: g._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

        // 822 obf: g.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 822 obf: g.fum.a
    static #field_9346: unknown;

    // 822 obf: g.fum.i
    static readonly #field_9347 = 65535;

    // 822 obf: g.fum.h
    static #field_9348 = 0;

    // 822 obf: g.fum.g
    static #field_9349 = 0;

    // 822 obf: g.fum.d
    static #field_9350: MaterialRaw[] | null = null;

    // 822 obf: g.fum.b
    static #field_9351: MaterialRaw | null = null;

    private constructor() {}

    // 822 obf: g.fum._lkn
    static getMaterialCount(): number {
        return MaterialRawLoader.#field_9348;
    }

    // 822 obf: g.fum._lkp
    static getMaterialArrayLength(): number {
        return MaterialRawLoader.#field_9349;
    }

    // 822 obf: g.fum._bg
    static init(
        arg0: {
            // 822 obf: g._lja
            indexReady: (arg0: unknown) => unknown;

            // 822 obf: g._lje
            groupReady: (arg0: unknown, arg1: number) => unknown;

            // 822 obf: g._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

            // 822 obf: g.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown
    ): void {
        MaterialRawLoader.#field_9345 = arg0;
        MaterialRawLoader.#field_9346 = arg1;
    }

    // 822 obf: g.fum._kb
    static destroy(): void {
        MaterialRawLoader.#field_9348 = 0;
        MaterialRawLoader.#field_9349 = 0;
        MaterialRawLoader.#field_9350 = null;
        MaterialRawLoader.#field_9351 = null;
    }

    // 822 obf: g.fum._lkr
    static getMaterialRaws(): MaterialRaw[] | null {
        return MaterialRawLoader.#field_9350;
    }

    // 822 obf: g.fum._lks
    static getNullMaterialRaw(): MaterialRaw | null {
        return MaterialRawLoader.#field_9351;
    }

    // 822 obf: g.fum._qf
    static service(): boolean {
        if (!MaterialRawLoader.#field_9345.indexReady(MaterialRawLoader.#field_9346)) {
            return false;
        }
        if (MaterialRawLoader.#field_9350 === null) {
            const var1 = MaterialRawLoader.#field_9345.groupReady(MaterialRawLoader.#field_9346, 0);
            if (var1) {
                MaterialRawLoader.#field_9349 = MaterialRawLoader.#field_9345
                    .getIndex(MaterialRawLoader.#field_9346)
                    .getGroupFileArrayLength(0);
                MaterialRawLoader.#field_9350 = new Array<MaterialRaw>(MaterialRawLoader.#field_9349 + 1);
                for (let var2 = 0; var2 < MaterialRawLoader.#field_9349; var2++) {
                    const var3 = MaterialRawLoader.#field_9345.getFile(MaterialRawLoader.#field_9346, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        MaterialRawLoader.#field_9350[var2] = new (
                            MaterialRaw as (new (arg0: number, arg1: typeof var3) => MaterialRaw) & typeof MaterialRaw
                        )(var2, var3);
                        MaterialRawLoader.#field_9348++;
                    }
                }
                MaterialRawLoader.#field_9351 = new MaterialRaw(-1, null);
                return true;
            }
        }
        return false;
    }
}
