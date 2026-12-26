import { MaterialRawLoader } from '../../runetek5/MaterialRawLoader';
import { Material } from './Material';

// 780 obf: g.fjf.n
let field_9152: unknown;
// 780 obf: g.fjf.o
let field_9153: unknown;
// 780 obf: g.fjf.j
const field_9154 = 65535;
// 780 obf: g.fjf.m
let field_9155: typeof MaterialRawLoader | null;

// 780 obf: g.fjf.d
// 780 obf: g.fjf
export class MaterialManager {
    // 780 obf: g.fjf.c
    static #field_9156: unknown;

    // 780 obf: g.fjf.a
    static #field_9157: number;

    // 780 obf: g.fjf.p
    static #field_9158: Material[] | null = null;

    private constructor() {}

    // 780 obf: g.fjf._bg
    static init(arg0: {
        // 780 obf: g._bk
        js5ResourceProvider: unknown;
        // 780 obf: g._beg
        materialsJs5: unknown;
        // 780 obf: g._wex
        materialCount: unknown;
        // 780 obf: g._wey
        materialArrayLength: number;
        // 780 obf: g._wfa
        materials: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_9152 = arg0.js5ResourceProvider;
            field_9153 = arg0.materialsJs5;
            field_9155 = MaterialRawLoader;
            (field_9155.init as ((arg0: typeof field_9152, arg1: typeof field_9153) => void) & typeof field_9155.init)(
                field_9152,
                field_9153
            );
        } else {
            MaterialManager.#field_9156 = arg0.materialCount;
            MaterialManager.#field_9157 = arg0.materialArrayLength;
            MaterialManager.#field_9158 = arg0.materials as Material[] | null;
            for (let var1 = 0; var1 < MaterialManager.#field_9157; var1++) {
                if (MaterialManager.#field_9158![var1] !== undefined) {
                    MaterialManager.#field_9158![var1] = new (
                        Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                    )(undefined, MaterialManager.#field_9158![var1]);
                }
            }
            if (MaterialManager.#field_9158![MaterialManager.#field_9157] !== undefined) {
                MaterialManager.#field_9158![field_9154] = new (
                    Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                )(undefined, MaterialManager.#field_9158![MaterialManager.#field_9157]);
            }
        }
    }

    // 780 obf: g.fjf._rv
    static serialize(): { materialCount: unknown; materialArrayLength: number; materials: unknown[] } {
        const var1 = new Array<unknown>(MaterialManager.#field_9157 + 1);
        for (let var2 = 0; var2 < MaterialManager.#field_9157; var2++) {
            if (MaterialManager.#field_9158![var2] !== undefined) {
                var1[var2] = MaterialManager.#field_9158![var2].serialize();
            }
        }
        if (MaterialManager.#field_9158![field_9154] !== undefined) {
            var1[MaterialManager.#field_9157] = MaterialManager.#field_9158![field_9154].serialize();
        }
        return {
            materialCount: MaterialManager.#field_9156,
            materialArrayLength: MaterialManager.#field_9157,
            materials: var1
        };
    }

    // 780 obf: g.fjf._lkn
    static getMaterialCount(): unknown {
        return MaterialManager.#field_9156;
    }

    // 780 obf: g.fjf._sxj
    static getMaterials(): Material[] | null {
        return MaterialManager.#field_9158;
    }

    // 780 obf: g.fjf._sxk
    static hasMaterials(): boolean {
        return MaterialManager.#field_9158 !== null;
    }

    // 780 obf: g.fjf._nuq
    static getMaterial(arg0: number): Material {
        if (MaterialManager.#field_9158 === null) {
            throw new Error('2952 ');
        }
        return MaterialManager.#field_9158[arg0];
    }

    // 780 obf: g.fjf._bfc
    static mainLogic(): void {
        if (MaterialManager.#field_9158 === null) {
            const var1 = field_9155!.service();
            if (var1) {
                MaterialManager.#field_9157 = field_9155!.getMaterialArrayLength();
                MaterialManager.#field_9156 = field_9155!.getMaterialCount();
                const var2 = field_9155!.getMaterialRaws();
                MaterialManager.#field_9158 = new Array<Material>(MaterialManager.#field_9157);
                for (let var3 = 0; var3 < MaterialManager.#field_9157; var3++) {
                    if (var2![var3] !== undefined) {
                        MaterialManager.#field_9158[var3] = new Material(var2![var3]);
                    } else {
                        (var2![var3] as NonNullable<typeof var2>[number] | null) = null;
                    }
                }
                MaterialManager.#field_9158[field_9154] = new (Material as (new (arg0: unknown) => Material) & typeof Material)(
                    field_9155!.getNullMaterialRaw()
                );
                field_9155!.destroy();
                field_9155 = null;
            }
        }
    }
}
