import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { MaterialRaw } from './MaterialRaw';

// 831 obf: f.fum.e
// 831 obf: f.fum
export class MaterialRawLoader {
    // 831 obf: f.fum.c
    static #field_9388: {
        // 831 obf: f._lja
        indexReady: (arg0: unknown) => unknown;

        // 831 obf: f._lje
        groupReady: (arg0: unknown, arg1: number) => unknown;

        // 831 obf: f._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

        // 831 obf: f.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 831 obf: f.fum.a
    static #field_9389: unknown;

    // 831 obf: f.fum.i
    static readonly #field_9390 = 65535;

    // 831 obf: f.fum.h
    static #field_9391 = 0;

    // 831 obf: f.fum.g
    static #field_9392 = 0;

    // 831 obf: f.fum.d
    static #field_9393: MaterialRaw[] | null = null;

    // 831 obf: f.fum.b
    static #field_9394: MaterialRaw | null = null;

    private constructor() {}

    // 831 obf: f.fum._lkn
    static getMaterialCount(): number {
        return MaterialRawLoader.#field_9391;
    }

    // 831 obf: f.fum._lkp
    static getMaterialArrayLength(): number {
        return MaterialRawLoader.#field_9392;
    }

    // 831 obf: f.fum._bg
    static init(
        arg0: {
            // 831 obf: f._lja
            indexReady: (arg0: unknown) => unknown;

            // 831 obf: f._lje
            groupReady: (arg0: unknown, arg1: number) => unknown;

            // 831 obf: f._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

            // 831 obf: f.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown
    ): void {
        MaterialRawLoader.#field_9388 = arg0;
        MaterialRawLoader.#field_9389 = arg1;
    }

    // 831 obf: f.fum._kb
    static destroy(): void {
        MaterialRawLoader.#field_9391 = 0;
        MaterialRawLoader.#field_9392 = 0;
        MaterialRawLoader.#field_9393 = null;
        MaterialRawLoader.#field_9394 = null;
    }

    // 831 obf: f.fum._lkr
    static getMaterialRaws(): MaterialRaw[] | null {
        return MaterialRawLoader.#field_9393;
    }

    // 831 obf: f.fum._lks
    static getNullMaterialRaw(): MaterialRaw | null {
        return MaterialRawLoader.#field_9394;
    }

    // 831 obf: f.fum._qf
    static service(): boolean {
        if (!MaterialRawLoader.#field_9388.indexReady(MaterialRawLoader.#field_9389)) {
            return false;
        }
        if (MaterialRawLoader.#field_9393 === null) {
            const var1 = MaterialRawLoader.#field_9388.groupReady(MaterialRawLoader.#field_9389, 0);
            if (var1) {
                MaterialRawLoader.#field_9392 = MaterialRawLoader.#field_9388
                    .getIndex(MaterialRawLoader.#field_9389)
                    .getGroupFileArrayLength(0);
                MaterialRawLoader.#field_9393 = new Array<MaterialRaw>(MaterialRawLoader.#field_9392 + 1);
                for (let var2 = 0; var2 < MaterialRawLoader.#field_9392; var2++) {
                    const var3 = MaterialRawLoader.#field_9388.getFile(MaterialRawLoader.#field_9389, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        MaterialRawLoader.#field_9393[var2] = new (
                            MaterialRaw as (new (arg0: number, arg1: typeof var3) => MaterialRaw) & typeof MaterialRaw
                        )(var2, var3);
                        MaterialRawLoader.#field_9391++;
                    }
                }
                MaterialRawLoader.#field_9394 = new MaterialRaw(-1, null);
                return true;
            }
        }
        return false;
    }
}
