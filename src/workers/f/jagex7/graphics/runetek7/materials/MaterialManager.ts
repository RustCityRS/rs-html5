import { MaterialRawLoader } from '../../runetek5/MaterialRawLoader';
import { Material } from './Material';

// 789 obf: f.fjf.n
let field_9292: unknown;
// 789 obf: f.fjf.o
let field_9293: unknown;
// 789 obf: f.fjf.j
const field_9294 = 65535;
// 789 obf: f.fjf.m
let field_9295: typeof MaterialRawLoader | null;

// 789 obf: f.fjf.d
// 789 obf: f.fjf
export class MaterialManager {
    // 789 obf: f.fjf.c
    static #field_9296: unknown;

    // 789 obf: f.fjf.a
    static #field_9297: number;

    // 789 obf: f.fjf.p
    static #field_9298: Material[] | null = null;

    private constructor() {}

    // 789 obf: f.fjf._bg
    static init(arg0: {
        // 789 obf: f._bk
        js5ResourceProvider: unknown;
        // 789 obf: f._beg
        materialsJs5: unknown;
        // 789 obf: f._wsy
        materialCount: unknown;
        // 789 obf: f._wsz
        materialArrayLength: number;
        // 789 obf: f._wtb
        materials: unknown;
    }): void {
        if (arg0.js5ResourceProvider !== undefined) {
            field_9292 = arg0.js5ResourceProvider;
            field_9293 = arg0.materialsJs5;
            field_9295 = MaterialRawLoader;
            (field_9295.init as ((arg0: typeof field_9292, arg1: typeof field_9293) => void) & typeof field_9295.init)(
                field_9292,
                field_9293
            );
        } else {
            MaterialManager.#field_9296 = arg0.materialCount;
            MaterialManager.#field_9297 = arg0.materialArrayLength;
            MaterialManager.#field_9298 = arg0.materials as Material[] | null;
            for (let var1 = 0; var1 < MaterialManager.#field_9297; var1++) {
                if (MaterialManager.#field_9298![var1] !== undefined) {
                    MaterialManager.#field_9298![var1] = new (
                        Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                    )(undefined, MaterialManager.#field_9298![var1]);
                }
            }
            if (MaterialManager.#field_9298![MaterialManager.#field_9297] !== undefined) {
                MaterialManager.#field_9298![field_9294] = new (
                    Material as (new (arg0: undefined, arg1: Material) => Material) & typeof Material
                )(undefined, MaterialManager.#field_9298![MaterialManager.#field_9297]);
            }
        }
    }

    // 789 obf: f.fjf._rv
    static serialize(): { materialCount: unknown; materialArrayLength: number; materials: unknown[] } {
        const var1 = new Array<unknown>(MaterialManager.#field_9297 + 1);
        for (let var2 = 0; var2 < MaterialManager.#field_9297; var2++) {
            if (MaterialManager.#field_9298![var2] !== undefined) {
                var1[var2] = MaterialManager.#field_9298![var2].serialize();
            }
        }
        if (MaterialManager.#field_9298![field_9294] !== undefined) {
            var1[MaterialManager.#field_9297] = MaterialManager.#field_9298![field_9294].serialize();
        }
        return {
            materialCount: MaterialManager.#field_9296,
            materialArrayLength: MaterialManager.#field_9297,
            materials: var1
        };
    }

    // 789 obf: f.fjf._lkn
    static getMaterialCount(): unknown {
        return MaterialManager.#field_9296;
    }

    // 789 obf: f.fjf._sxj
    static getMaterials(): Material[] | null {
        return MaterialManager.#field_9298;
    }

    // 789 obf: f.fjf._sxk
    static hasMaterials(): boolean {
        return MaterialManager.#field_9298 !== null;
    }

    // 789 obf: f.fjf._nuq
    static getMaterial(arg0: number): Material {
        if (MaterialManager.#field_9298 === null) {
            throw new Error('2952 ');
        }
        return MaterialManager.#field_9298[arg0];
    }

    // 789 obf: f.fjf._bfc
    static mainLogic(): void {
        if (MaterialManager.#field_9298 === null) {
            const var1 = field_9295!.service();
            if (var1) {
                MaterialManager.#field_9297 = field_9295!.getMaterialArrayLength();
                MaterialManager.#field_9296 = field_9295!.getMaterialCount();
                const var2 = field_9295!.getMaterialRaws();
                MaterialManager.#field_9298 = new Array<Material>(MaterialManager.#field_9297);
                for (let var3 = 0; var3 < MaterialManager.#field_9297; var3++) {
                    if (var2![var3] !== undefined) {
                        MaterialManager.#field_9298[var3] = new Material(var2![var3]);
                    } else {
                        (var2![var3] as NonNullable<typeof var2>[number] | null) = null;
                    }
                }
                MaterialManager.#field_9298[field_9294] = new (Material as (new (arg0: unknown) => Material) & typeof Material)(
                    field_9295!.getNullMaterialRaw()
                );
                field_9295!.destroy();
                field_9295 = null;
            }
        }
    }
}
