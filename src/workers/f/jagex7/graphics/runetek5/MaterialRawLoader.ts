import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { MaterialRaw } from './MaterialRaw';

// 789 obf: f.fum.e
// 789 obf: f.fum
export class MaterialRawLoader {
    // 789 obf: f.fum.c
    static #field_9116: {
        // 789 obf: f._lja
        indexReady: (arg0: unknown) => unknown;

        // 789 obf: f._lje
        groupReady: (arg0: unknown, arg1: number) => unknown;

        // 789 obf: f._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

        // 789 obf: f.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 789 obf: f.fum.a
    static #field_9117: unknown;

    // 789 obf: f.fum.i
    static readonly #field_9118 = 65535;

    // 789 obf: f.fum.h
    static #field_9119 = 0;

    // 789 obf: f.fum.g
    static #field_9120 = 0;

    // 789 obf: f.fum.d
    static #field_9121: MaterialRaw[] | null = null;

    // 789 obf: f.fum.b
    static #field_9122: MaterialRaw | null = null;

    private constructor() {}

    // 789 obf: f.fum._lkn
    static getMaterialCount(): number {
        return MaterialRawLoader.#field_9119;
    }

    // 789 obf: f.fum._lkp
    static getMaterialArrayLength(): number {
        return MaterialRawLoader.#field_9120;
    }

    // 789 obf: f.fum._bg
    static init(
        arg0: {
            // 789 obf: f._lja
            indexReady: (arg0: unknown) => unknown;

            // 789 obf: f._lje
            groupReady: (arg0: unknown, arg1: number) => unknown;

            // 789 obf: f._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

            // 789 obf: f.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown
    ): void {
        MaterialRawLoader.#field_9116 = arg0;
        MaterialRawLoader.#field_9117 = arg1;
    }

    // 789 obf: f.fum._kb
    static destroy(): void {
        MaterialRawLoader.#field_9119 = 0;
        MaterialRawLoader.#field_9120 = 0;
        MaterialRawLoader.#field_9121 = null;
        MaterialRawLoader.#field_9122 = null;
    }

    // 789 obf: f.fum._lkr
    static getMaterialRaws(): MaterialRaw[] | null {
        return MaterialRawLoader.#field_9121;
    }

    // 789 obf: f.fum._lks
    static getNullMaterialRaw(): MaterialRaw | null {
        return MaterialRawLoader.#field_9122;
    }

    // 789 obf: f.fum._qf
    static service(): boolean {
        if (!MaterialRawLoader.#field_9116.indexReady(MaterialRawLoader.#field_9117)) {
            return false;
        }
        if (MaterialRawLoader.#field_9121 === null) {
            const var1 = MaterialRawLoader.#field_9116.groupReady(MaterialRawLoader.#field_9117, 0);
            if (var1) {
                MaterialRawLoader.#field_9120 = MaterialRawLoader.#field_9116
                    .getIndex(MaterialRawLoader.#field_9117)
                    .getGroupFileArrayLength(0);
                MaterialRawLoader.#field_9121 = new Array<MaterialRaw>(MaterialRawLoader.#field_9120 + 1);
                for (let var2 = 0; var2 < MaterialRawLoader.#field_9120; var2++) {
                    const var3 = MaterialRawLoader.#field_9116.getFile(MaterialRawLoader.#field_9117, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        MaterialRawLoader.#field_9121[var2] = new (
                            MaterialRaw as (new (arg0: number, arg1: typeof var3) => MaterialRaw) & typeof MaterialRaw
                        )(var2, var3);
                        MaterialRawLoader.#field_9119++;
                    }
                }
                MaterialRawLoader.#field_9122 = new MaterialRaw(-1, null);
                return true;
            }
        }
        return false;
    }
}
