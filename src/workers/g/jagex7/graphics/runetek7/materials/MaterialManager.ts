import { MaterialRawLoader } from '../../runetek5/MaterialRawLoader';
import { Material } from './Material';

// 854 obf: g.fjf.n
let field_9500: unknown;
// 854 obf: g.fjf.o
let field_9501: unknown;
// 854 obf: g.fjf.j
const field_9502 = 65535;
// 854 obf: g.fjf.m
let field_9503: typeof MaterialRawLoader | null;

// 854 obf: g.fjf.d
// 854 obf: g.fjf
export class MaterialManager {
    // 854 obf: g.fjf.c
    static #field_9504: unknown;

    // 854 obf: g.fjf.a
    static #field_9505: number;

    // 854 obf: g.fjf.p
    static #field_9506: Material[] | null = null;

    private constructor() {}

    // 854 obf: g.fjf._bg
    static init(arg0: {
        // 854 obf: g._bk
        js5ResourceProvider: unknown;
        // 854 obf: g._beg
        materialsJs5: unknown;
        // 854 obf: g._xze
        materialCount: unknown;
        // 854 obf: g._xzg
        materialArrayLength: number;
        // 854 obf: g._xzi
        materials: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_9500 = arg0.js5ResourceProvider;
            field_9501 = arg0.materialsJs5;
            field_9503 = MaterialRawLoader;
            (field_9503.init as ((arg0: typeof field_9500, arg1: typeof field_9501) => void) & typeof field_9503.init)(
                field_9500,
                field_9501
            );
        } else {
            MaterialManager.#field_9504 = arg0.materialCount;
            MaterialManager.#field_9505 = arg0.materialArrayLength;
            MaterialManager.#field_9506 = arg0.materials as Material[] | null;
            for (let var1 = 0; var1 < MaterialManager.#field_9505; var1++) {
                if (MaterialManager.#field_9506![var1] !== undefined) {
                    MaterialManager.#field_9506![var1] = new (
                        Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                    )(undefined, MaterialManager.#field_9506![var1]);
                }
            }
            if (MaterialManager.#field_9506![MaterialManager.#field_9505] !== undefined) {
                MaterialManager.#field_9506![field_9502] = new (
                    Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                )(undefined, MaterialManager.#field_9506![MaterialManager.#field_9505]);
            }
        }
    }

    // 854 obf: g.fjf._rv
    static serialize(): { materialCount: unknown; materialArrayLength: number; materials: unknown[] } {
        const var1 = new Array<unknown>(MaterialManager.#field_9505 + 1);
        for (let var2 = 0; var2 < MaterialManager.#field_9505; var2++) {
            if (MaterialManager.#field_9506![var2] !== undefined) {
                var1[var2] = MaterialManager.#field_9506![var2].serialize();
            }
        }
        if (MaterialManager.#field_9506![field_9502] !== undefined) {
            var1[MaterialManager.#field_9505] = MaterialManager.#field_9506![field_9502].serialize();
        }
        return {
            materialCount: MaterialManager.#field_9504,
            materialArrayLength: MaterialManager.#field_9505,
            materials: var1
        };
    }

    // 854 obf: g.fjf._lkn
    static getMaterialCount(): unknown {
        return MaterialManager.#field_9504;
    }

    // 854 obf: g.fjf._sxj
    static getMaterials(): Material[] | null {
        return MaterialManager.#field_9506;
    }

    // 854 obf: g.fjf._sxk
    static hasMaterials(): boolean {
        return MaterialManager.#field_9506 !== null;
    }

    // 854 obf: g.fjf._nuq
    static getMaterial(arg0: number): Material {
        if (MaterialManager.#field_9506 === null) {
            throw new Error('2952 ');
        }
        return MaterialManager.#field_9506[arg0];
    }

    // 854 obf: g.fjf._bfc
    static mainLogic(): void {
        if (MaterialManager.#field_9506 === null) {
            const var1 = field_9503!.service();
            if (var1) {
                MaterialManager.#field_9505 = field_9503!.getMaterialArrayLength();
                MaterialManager.#field_9504 = field_9503!.getMaterialCount();
                const var2 = field_9503!.getMaterialRaws();
                MaterialManager.#field_9506 = new Array<Material>(MaterialManager.#field_9505);
                for (let var3 = 0; var3 < MaterialManager.#field_9505; var3++) {
                    if (var2![var3] !== undefined) {
                        MaterialManager.#field_9506[var3] = new Material(var2![var3]);
                    } else {
                        (var2![var3] as NonNullable<typeof var2>[number] | null) = null;
                    }
                }
                MaterialManager.#field_9506[field_9502] = new (Material as (new (arg0: unknown) => Material) & typeof Material)(
                    field_9503!.getNullMaterialRaw()
                );
                field_9503!.destroy();
                field_9503 = null;
            }
        }
    }
}
