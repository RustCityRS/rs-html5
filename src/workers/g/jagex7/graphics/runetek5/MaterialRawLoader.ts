import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { MaterialRaw } from './MaterialRaw';

// 783 obf: g.fum.e
// 783 obf: g.fum
export class MaterialRawLoader {
    // 783 obf: g.fum.c
    static #field_9005: {
        // 783 obf: g._lja
        indexReady: (arg0: unknown) => unknown;

        // 783 obf: g._lje
        groupReady: (arg0: unknown, arg1: number) => unknown;

        // 783 obf: g._hcc
        getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

        // 783 obf: g.getFile
        getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
    };

    // 783 obf: g.fum.a
    static #field_9006: unknown;

    // 783 obf: g.fum.i
    static readonly #field_9007 = 65535;

    // 783 obf: g.fum.h
    static #field_9008 = 0;

    // 783 obf: g.fum.g
    static #field_9009 = 0;

    // 783 obf: g.fum.d
    static #field_9010: MaterialRaw[] | null = null;

    // 783 obf: g.fum.b
    static #field_9011: MaterialRaw | null = null;

    private constructor() {}

    // 783 obf: g.fum._lkn
    static getMaterialCount(): number {
        return MaterialRawLoader.#field_9008;
    }

    // 783 obf: g.fum._lkp
    static getMaterialArrayLength(): number {
        return MaterialRawLoader.#field_9009;
    }

    // 783 obf: g.fum._bg
    static init(
        arg0: {
            // 783 obf: g._lja
            indexReady: (arg0: unknown) => unknown;

            // 783 obf: g._lje
            groupReady: (arg0: unknown, arg1: number) => unknown;

            // 783 obf: g._hcc
            getIndex: (arg0: unknown) => { getGroupFileArrayLength: (arg0: number) => number };

            // 783 obf: g.getFile
            getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
        },
        arg1: unknown
    ): void {
        MaterialRawLoader.#field_9005 = arg0;
        MaterialRawLoader.#field_9006 = arg1;
    }

    // 783 obf: g.fum._kb
    static destroy(): void {
        MaterialRawLoader.#field_9008 = 0;
        MaterialRawLoader.#field_9009 = 0;
        MaterialRawLoader.#field_9010 = null;
        MaterialRawLoader.#field_9011 = null;
    }

    // 783 obf: g.fum._lkr
    static getMaterialRaws(): MaterialRaw[] | null {
        return MaterialRawLoader.#field_9010;
    }

    // 783 obf: g.fum._lks
    static getNullMaterialRaw(): MaterialRaw | null {
        return MaterialRawLoader.#field_9011;
    }

    // 783 obf: g.fum._qf
    static service(): boolean {
        if (!MaterialRawLoader.#field_9005.indexReady(MaterialRawLoader.#field_9006)) {
            return false;
        }
        if (MaterialRawLoader.#field_9010 === null) {
            const var1 = MaterialRawLoader.#field_9005.groupReady(MaterialRawLoader.#field_9006, 0);
            if (var1) {
                MaterialRawLoader.#field_9009 = MaterialRawLoader.#field_9005
                    .getIndex(MaterialRawLoader.#field_9006)
                    .getGroupFileArrayLength(0);
                MaterialRawLoader.#field_9010 = new Array<MaterialRaw>(MaterialRawLoader.#field_9009 + 1);
                for (let var2 = 0; var2 < MaterialRawLoader.#field_9009; var2++) {
                    const var3 = MaterialRawLoader.#field_9005.getFile(MaterialRawLoader.#field_9006, 0, var2, Js5FetchPriority.COPY);
                    if (var3 !== undefined) {
                        MaterialRawLoader.#field_9010[var2] = new (
                            MaterialRaw as (new (arg0: number, arg1: typeof var3) => MaterialRaw) & typeof MaterialRaw
                        )(var2, var3);
                        MaterialRawLoader.#field_9008++;
                    }
                }
                MaterialRawLoader.#field_9011 = new MaterialRaw(-1, null);
                return true;
            }
        }
        return false;
    }
}
